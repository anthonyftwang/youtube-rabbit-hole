chrome.storage.sync.get(["hideTrending", "hideSubs"], function (result) {
  var hideTrending = result.hideTrending;
  var hideSubs = result.hideSubs;
  function checkRedirect() {
    var path = window.location.pathname;
    if (hideTrending == true && path.indexOf("/feed/trending") === 0) {
      window.location.replace("https://www.youtube.com/");
    }
    if (hideSubs == true && path.indexOf("/feed/subscriptions") === 0) {
      window.location.replace("https://www.youtube.com/");
    }
  }
  checkRedirect();
  window.setInterval(checkRedirect, 500);
});
