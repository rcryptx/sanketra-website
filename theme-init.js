(function () {
  var root = document.documentElement;
  var theme = null;
  var storageUnavailable = false;

  try {
    theme = window.localStorage.getItem("sanketra-theme");
    if (theme !== "dark" && theme !== "light") {
      theme = null;
    }
  } catch (error) {
    storageUnavailable = true;
  }

  var hasPreference = theme !== null;
  if (!hasPreference) {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  root.dataset.theme = theme;
  window.sanketraThemeState = {
    hasPreference: hasPreference,
    storageUnavailable: storageUnavailable
  };
})();
