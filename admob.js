import { AdMob } from '@capacitor-community/admob';
import { Capacitor } from '@capacitor/core';

const APP_ID = 'ca-app-pub-6206813798090647~1317482219';
const LIVE_REWARDED_ID = 'ca-app-pub-6206813798090647/4848698967';
const USE_TEST_ADS = true;
const TEST_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';
const REWARDED_ID = USE_TEST_ADS ? TEST_REWARDED_ID : LIVE_REWARDED_ID;

let ready = false, busy = false;
async function prepare() {
  if (!Capacitor.isNativePlatform()) return false;
  try {
    await AdMob.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: USE_TEST_ADS, immersiveMode: true });
    ready = true; return true;
  } catch (e) { ready = false; console.error('Ad load failed', e); return false; }
}
async function initialize() {
  if (!Capacitor.isNativePlatform()) return;
  try { await AdMob.initialize(); await prepare(); }
  catch (e) { console.error('AdMob initialization failed', e); }
}
window.EarnlyAds = {
  async watch() {
    if (!Capacitor.isNativePlatform()) { window.toast?.('Native Android app required for AdMob.'); return; }
    if (busy) return;
    busy = true;
    try {
      if (!ready && !(await prepare())) { window.toast?.('Ad not ready. Try again shortly.'); return; }
      ready = false;
      const reward = await AdMob.showRewardVideoAd();
      if (reward && Number(reward.amount) > 0) window.earnlyRewardedAdCompleted?.();
    } catch (e) {
      console.error('Reward not earned or ad failed', e);
      window.toast?.('No reward earned. Please try again.');
    } finally { busy = false; prepare(); }
  }
};
initialize();
