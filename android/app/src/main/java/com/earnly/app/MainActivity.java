package com.earnly.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.appopen.AppOpenAd;

public class MainActivity extends BridgeActivity {
    private AppOpenAd appOpenAd;
    private boolean isShowingAd = false;
    private boolean hasShownAd = false;
    private static final String AD_UNIT_ID = "ca-app-pub-6206813798090647/3563541028";

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        MobileAds.initialize(this, initializationStatus -> loadAd());
    }

    private void loadAd() {
        if (appOpenAd != null || hasShownAd) return;
        AdRequest request = new AdRequest.Builder().build();
        AppOpenAd.load(this, AD_UNIT_ID, request,
            new AppOpenAd.AppOpenAdLoadCallback() {
                @Override
                public void onAdLoaded(AppOpenAd ad) {
                    appOpenAd = ad;
                    showAdIfAvailable();
                }
                @Override
                public void onAdFailedToLoad(LoadAdError error) {
                    appOpenAd = null;
                    android.widget.Toast.makeText(MainActivity.this,"Fail "+error.getCode(),1).show();
                }
            });
    }

    private void showAdIfAvailable() {
        if (isShowingAd || hasShownAd || appOpenAd == null) return;
        appOpenAd.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                appOpenAd = null;
                isShowingAd = false;
            }
            @Override
            public void onAdFailedToShowFullScreenContent(AdError error) {
                appOpenAd = null;
                isShowingAd = false;
            }
            @Override
            public void onAdShowedFullScreenContent() {
                isShowingAd = true;
                hasShownAd = true;
            }
        });
        appOpenAd.show(this);
    }
}
