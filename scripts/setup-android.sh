#!/usr/bin/env bash
# Android projesini üretir ve yerel dosyalarımızı (eklenti, ikon, izin) üstüne koyar.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d android ] || npx cap add android

PKG_DIR=android/app/src/main/java/com/worldedit/aracikutusu3
mkdir -p "$PKG_DIR"
cp android-overlay/java/*.java "$PKG_DIR/"
# ikonlar isteğe bağlı: klasör yoksa varsayılan ikonla devam et
if [ -d android-overlay/res ]; then cp -r android-overlay/res/. android/app/src/main/res/; fi

python3 - <<'PY'
import re
p='android/app/src/main/AndroidManifest.xml'
s=open(p,encoding='utf-8').read()
perm='<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />'
if 'WRITE_EXTERNAL_STORAGE' not in s:
    s=re.sub(r'(<uses-permission android:name="android.permission.INTERNET"\s*/>)',r'\1\n    '+perm,s,count=1)
open(p,'w',encoding='utf-8').write(s)
print('Manifest hazır')
PY

# kütüphaneleri npm paketlerinden www/lib içine kopyala
mkdir -p www/lib
cp node_modules/three/build/three.min.js www/lib/three.min.js
cp node_modules/jspdf/dist/jspdf.umd.min.js www/lib/jspdf.umd.min.js

npx cap sync android
echo "Tamam. APK için:  cd android && ./gradlew assembleDebug"
