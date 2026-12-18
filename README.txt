EARNLY CAPACITOR STARTER
Your uploaded Earnly HTML is included as index.html.

AdMob IDs:
App ID: ca-app-pub-6206813798090647~1317482219
Rewarded unit: ca-app-pub-6206813798090647/4848698967

The project defaults to Google's TEST rewarded ad unit. Keep test ads on while developing.
The live unit is selected only after changing USE_TEST_ADS to false in src/admob.js.

Build in a cloud environment with Node.js:
  npm install
  npm run build
  npx cap add android
  npx cap sync android

Then add the following inside <application> in android/app/src/main/AndroidManifest.xml:
  <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="@string/admob_app_id" />

And inside android/app/src/main/res/values/strings.xml:
  <string name="admob_app_id">ca-app-pub-6206813798090647~1317482219</string>

Build the debug APK with:
  cd android
  ./gradlew assembleDebug

This is a source project, not an APK. HTML Preview cannot show native AdMob ads.
A real release should use a secure backend / AdMob server-side verification; localStorage
points can be edited and are not secure for cash-value rewards.
