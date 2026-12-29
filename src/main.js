
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import './admob.js';
import { Capacitor } from '@capacitor/core';

// Make the native Firebase plugin available to Earnly
window.FirebaseAuthentication = FirebaseAuthentication;
window.Capacitor = Capacitor;

console.log('Earnly Firebase plugin loaded');
console.log(
  'Firebase plugin available:',
  Capacitor.isPluginAvailable('FirebaseAuthentication')
);
