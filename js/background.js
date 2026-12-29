chrome.runtime.onInstalled.addListener(function () {
  chrome.storage.sync.set({
    hideHomePage: true,
    hideTrending: true,
    hideSubs: true,
    hideSideBar: true,
    hideComments: true,
    hideNav: true,
    hideEndWall: true,
  });
});
