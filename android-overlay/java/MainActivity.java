package com.worldedit.aracikutusu3;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Yerel eklenti, super.onCreate'ten ÖNCE kaydedilmeli
        registerPlugin(SaveFilePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
