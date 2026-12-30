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
    private static final String AD_UNIT_ID = "ca-app-pub-3940256099942544/9257395921";

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        MobileAds.initialize(this, initializationStatus -> loadAd());
    }

    private void loadAd() {
        if (appOpenAd != null) return;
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
                }
            });
    }

    private void showAdIfAvailable() {
        if (isShowingAd || appOpenAd == null) return;
        appOpenAd.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                appOpenAd = null;
                isShowingAd = false;
                loadAd();
            }
            @Override
            public void onAdFailedToShowFullScreenContent(AdError error) {
                appOpenAd = null;
                isShowingAd = false;
                loadAd();
            }
            @Override
            public void onAdShowedFullScreenContent() {
                isShowingAd = true;
            }
        });
        appOpenAd.show(this);
    }
}
