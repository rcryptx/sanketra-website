(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var status = document.getElementById("theme-status");
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var state = window.sanketraThemeState;
  var systemTheme = window.matchMedia("(prefers-color-scheme: light)");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute("aria-checked", String(theme === "light"));
    toggle.setAttribute(
      "aria-label",
      theme === "light" ? "Switch to dark theme" : "Switch to light theme"
    );
    themeColor.setAttribute(
      "content",
      window.getComputedStyle(root).getPropertyValue("--color-page").trim()
    );
  }

  function showStorageWarning() {
    status.textContent =
      "Your theme preference could not be saved and will apply only for this visit.";
  }

  applyTheme(root.dataset.theme);

  if (state.storageUnavailable) {
    showStorageWarning();
  }

  if (!state.hasPreference) {
    var handleSystemThemeChange = function (event) {
      if (!state.hasPreference) {
        applyTheme(event.matches ? "light" : "dark");
      }
    };

    if (typeof systemTheme.addEventListener === "function") {
      systemTheme.addEventListener("change", handleSystemThemeChange);
    } else {
      systemTheme.addListener(handleSystemThemeChange);
    }
  }

  toggle.addEventListener("click", function () {
    var theme = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(theme);
    state.hasPreference = true;

    try {
      window.localStorage.setItem("sanketra-theme", theme);
      status.textContent = "";
    } catch (error) {
      showStorageWarning();
    }
  });
})();
