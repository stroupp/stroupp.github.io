// Marble Race Royale profile link: sends iPhones to the App Store and Android phones to Google Play,
// each with the source of the visit as a campaign tag. No cookies, no tracking.
// Source: the short address (/marble/ig, /marble/tt) or ?s=name; anything else counts as "web".
var MRR = {
  appStoreId: '6826707341',
  providerToken: '129669011', // "pt=" number from an App Store Connect campaign link (not a secret)
  playPackage: 'com.marbleraceroyale.game'
};

function mrrSource(search, path) {
  var m = /[?&]s=([a-z0-9_]{1,20})(?:&|$)/i.exec(search || '');
  if (m) return m[1].toLowerCase();
  var p = /\/(ig|tt)\/?(?:index\.html)?$/i.exec(path || '');
  return p ? { ig: 'ig', tt: 'tiktok' }[p[1].toLowerCase()] : 'web';
}

function mrrPlatform(ua, touchPoints) {
  if (/iPhone|iPad|iPod/.test(ua)) return 'ios';
  if (/Macintosh/.test(ua) && touchPoints > 1) return 'ios';   // iPadOS reports a Mac
  if (/Android/.test(ua)) return 'android';
  return 'other';
}

function mrrLinks(source, cfg) {
  cfg = cfg || MRR;
  var campaign = source + '_bio';
  var ios = cfg.providerToken
    ? 'https://apps.apple.com/app/apple-store/id' + cfg.appStoreId + '?pt=' + encodeURIComponent(cfg.providerToken) +
      '&ct=' + encodeURIComponent(campaign) + '&mt=8'
    : 'https://apps.apple.com/app/id' + cfg.appStoreId;
  var referrer = 'utm_source=' + source + '&utm_medium=bio&utm_campaign=mrr_bio';
  var play = 'https://play.google.com/store/apps/details?id=' + cfg.playPackage + '&referrer=' + encodeURIComponent(referrer);
  return { ios: ios, play: play };
}

// Where to send this visitor right away, or null to show the buttons.
function mrrRedirect(ua, touchPoints, source, cfg) {
  var links = mrrLinks(source, cfg);
  var platform = mrrPlatform(ua, touchPoints);
  return platform === 'ios' ? links.ios : platform === 'android' ? links.play : null;
}

if (typeof module !== 'undefined') module.exports = { MRR: MRR, mrrSource: mrrSource, mrrPlatform: mrrPlatform, mrrLinks: mrrLinks, mrrRedirect: mrrRedirect };
