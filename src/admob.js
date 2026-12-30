import { AdMob, RewardAdPluginEvents } from '@capacitor-community/admob';


const LIVE_REWARDED_ID = 'ca-app-pub-6206813798090647/4848698967';

const LIVE_APP_OPEN_ID = 'ca-app-pub-6206813798090647/3563541028';

const rewardedId = LIVE_REWARDED_ID;
const appOpenId = LIVE_APP_OPEN_ID;



let initialized = false;
let rewardedReady = false;

async function prepareRewarded() {
  rewardedReady = false;
  try {
    await AdMob.prepareRewardVideoAd({ adId: rewardedId, isTesting: false });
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
    await AdMob.initialize({ initializeForTesting: false });

    await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => {
      window.earnlyRewardedAdCompleted?.();
    });
    await AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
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
