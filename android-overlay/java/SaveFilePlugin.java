package com.worldedit.aracikutusu3;

import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Dosyayı doğrudan "İndirilenler" klasörüne yazar. Web tarafı üç çağrı yapar:
 *   begin({name, mime}) -> {id, name}
 *   write({id, data})   -> base64 parça ekler
 *   finish({id})        -> {name}  (dosya artık İndirilenler'de)
 * Android 10+ (API 29+): MediaStore, izin gerekmez.
 * Android 6-9 (API 23-28): klasöre doğrudan yazar, depolama izni ister.
 */
@CapacitorPlugin(
    name = "SaveFile",
    permissions = { @Permission(strings = { Manifest.permission.WRITE_EXTERNAL_STORAGE }, alias = "storage") }
)
public class SaveFilePlugin extends Plugin {

    private static class Session {
        OutputStream os;
        Uri uri;      // API 29+
        File file;    // API 23-28
        String name;
    }

    private final Map<String, Session> sessions = new ConcurrentHashMap<>();

    @PluginMethod
    public void begin(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q
                && getPermissionState("storage") != PermissionState.GRANTED) {
            requestPermissionForAlias("storage", call, "storagePermsCallback");
            return;
        }
        doBegin(call);
    }

    @PermissionCallback
    private void storagePermsCallback(PluginCall call) {
        if (getPermissionState("storage") == PermissionState.GRANTED) {
            doBegin(call);
        } else {
            call.reject("Depolama izni verilmedi");
        }
    }

    private void doBegin(PluginCall call) {
        String name = call.getString("name", "WD komutu.txt");
        String mime = call.getString("mime", "application/octet-stream");
        try {
            Session s = new Session();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentResolver cr = getContext().getContentResolver();
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                s.uri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (s.uri == null) { call.reject("Dosya oluşturulamadı"); return; }
                s.os = cr.openOutputStream(s.uri);
                s.name = displayName(cr, s.uri, name);
            } else {
                File dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                if (!dir.exists()) dir.mkdirs();
                s.file = uniqueFile(dir, name);
                s.os = new FileOutputStream(s.file);
                s.name = s.file.getName();
            }
            if (s.os == null) { call.reject("Dosya açılamadı"); return; }
            String id = UUID.randomUUID().toString();
            sessions.put(id, s);
            JSObject r = new JSObject();
            r.put("id", id);
            r.put("name", s.name);
            call.resolve(r);
        } catch (Exception e) {
            call.reject("Kaydedilemedi: " + e.getMessage());
        }
    }

    @PluginMethod
    public void write(PluginCall call) {
        Session s = sessions.get(call.getString("id", ""));
        String data = call.getString("data", "");
        if (s == null) { call.reject("Oturum yok"); return; }
        try {
            s.os.write(Base64.decode(data, Base64.DEFAULT));
            call.resolve();
        } catch (Exception e) {
            abort(call.getString("id", ""));
            call.reject("Yazılamadı: " + e.getMessage());
        }
    }

    @PluginMethod
    public void finish(PluginCall call) {
        String id = call.getString("id", "");
        Session s = sessions.remove(id);
        if (s == null) { call.reject("Oturum yok"); return; }
        try {
            s.os.flush();
            s.os.close();
            if (s.uri != null) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                getContext().getContentResolver().update(s.uri, v, null, null);
            }
            JSObject r = new JSObject();
            r.put("name", s.name);
            call.resolve(r);
        } catch (Exception e) {
            call.reject("Tamamlanamadı: " + e.getMessage());
        }
    }

    private void abort(String id) {
        Session s = sessions.remove(id);
        if (s == null) return;
        try { s.os.close(); } catch (Exception ignored) { }
        try {
            if (s.uri != null) getContext().getContentResolver().delete(s.uri, null, null);
            if (s.file != null) s.file.delete();
        } catch (Exception ignored) { }
    }

    private static String displayName(ContentResolver cr, Uri uri, String fallback) {
        try (Cursor c = cr.query(uri, new String[] { MediaStore.MediaColumns.DISPLAY_NAME }, null, null, null)) {
            if (c != null && c.moveToFirst()) return c.getString(0);
        } catch (Exception ignored) { }
        return fallback;
    }

    /** "WD komutu.txt" varsa "WD komutu(1).txt", "WD komutu(2).txt" ... */
    private static File uniqueFile(File dir, String name) {
        File f = new File(dir, name);
        if (!f.exists()) return f;
        int dot = name.lastIndexOf('.');
        String base = dot > 0 ? name.substring(0, dot) : name;
        String ext = dot > 0 ? name.substring(dot) : "";
        for (int i = 1; ; i++) {
            f = new File(dir, base + "(" + i + ")" + ext);
            if (!f.exists()) return f;
        }
    }
}
