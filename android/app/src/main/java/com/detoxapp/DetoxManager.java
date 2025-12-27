package com.detoxapp;

import android.os.Handler;
import android.os.Looper;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class DetoxManager extends ReactContextBaseJavaModule {
    private static final String MODULE_NAME = "DetoxManager";
    public static final String READY_EVENT = "DetoxReady";

    public DetoxManager(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @ReactMethod
    public void sendReadyEvent() {
        sendEvent("DetoxReady", null);
    }

    @ReactMethod
    public void sendTestComplete(String testName) {
        sendEvent("DetoxTestComplete", testName);
    }

    private void sendEvent(String eventName, Object eventData) {
        if (getReactApplicationContext().hasActiveCatalystInstance()) {
            getReactApplicationContext()
                    .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                    .emit(eventName, eventData);
        }
    }
}
