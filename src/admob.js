import { AdMob, RewardAdPluginEvents, AppOpenAdPluginEvents } from '@capacitor-community/admob';

const USE_TEST_ADS = true;
const LIVE_REWARDED_ID = 'ca-app-pub-6206813798090647/4848698967';
const TEST_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';
const LIVE_APP_OPEN_ID = 'ca-app-pub-6206813798090647/3563541028';
const TEST_APP_OPEN_ID = 'ca-app-pub-3940256099942544/9257395921';

const rewardedId = USE_TEST_ADS ? TEST_REWARDED_ID : LIVE_REWARDED_ID;
const appOpenId = USE_TEST_ADS ? TEST_APP_OPEN_ID : LIVE_APP_OPEN_ID;

let initialized = false;
let rewardedReady = false;

async function prepareRewarded() {
  rewardedReady = false;
  try {
    await AdMob.prepareRewardVideoAd({ adId: rewardedId, isTesting: USE_TEST_ADS });
    rewardedReady = true;
  } catch (e) {
    console.warn('Rewarded failed to load', e);
  }
}

async function showAppOpen() {
  try {
    await AdMob.loadAppOpen({ adId: appOpenId });
    await AdMob.showAppOpen({ adId: appOpenId });
  } catch (e) {
    console.warn('App Open failed', e);
  }
}

async function init() {
  if (initialized) return;
  try {
    await AdMob.initialize({ initializeForTesting: USE_TEST_ADS });

    await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => {
      window.earnlyRewardedAdCompleted?.();
    });
    await AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
      prepareRewarded();
    });
    await AdMob.addListener(AppOpenAdPluginEvents.Closed, () => {
      prepareRewarded();
    });

    initialized = true;
    await showAppOpen();
    await prepareRewarded();
  } catch (e) {
    console.warn('AdMob init failed', e);
  }
}

window.EarnlyAds = {
  async watch() {
    if (!initialized) await init();
    if (!rewardedReady) {
      await prepareRewarded();
      if (!rewardedReady) return false;
    }
    try {
      await AdMob.showRewardVideoAd();
      rewardedReady = false;
      return true;
    } catch (e) {
      console.warn('Rewarded failed to show', e);
      prepareRewarded();
      return false;
    }
  }
};

init();
