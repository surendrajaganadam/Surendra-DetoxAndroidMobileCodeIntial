/**
 * Detox-aware wrapper for the React Native app
 * This component handles Detox initialization and ready signals
 */

import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NativeModules, NativeEventEmitter } from 'react-native';
import App from './App';

const DetoxApp = (): React.JSX.Element => {
  useEffect(() => {
    // Signal to Detox that the app is ready
    const sendReadySignal = async () => {
      console.log('[Detox] Sending ready signal...');
      try {
        if (NativeModules.DetoxManager) {
          if (NativeModules.DetoxManager.sendReadyEvent) {
            await NativeModules.DetoxManager.sendReadyEvent();
            console.log('[Detox] Ready signal sent');
          }
        } else {
          console.log('[Detox] DetoxManager module not available');
        }
      } catch (e) {
        console.log('[Detox] Error sending ready signal:', e);
      }
    };

    // Send ready signal after a small delay to ensure React has fully initialized
    const timeout = setTimeout(() => {
      sendReadySignal();
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaProvider>
      <App />
    </SafeAreaProvider>
  );
};

export default DetoxApp;
