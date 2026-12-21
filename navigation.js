(function () {
  var menu = document.querySelector(".mobile-navigation");

  if (!menu) {
    return;
  }

  menu.addEventListener("click", function (event) {
    if (event.target.closest(".main-navigation__list--mobile a")) {
      menu.open = false;

      if (event.detail === 0) {
        window.setTimeout(function () {
          menu.querySelector("summary").focus({ preventScroll: true });
        }, 0);
      }
    }
  });
})();
