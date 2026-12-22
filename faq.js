(function () {
  var categories = document.querySelectorAll(".faq-category");

  categories.forEach(function (category) {
    var detailsList = category.querySelectorAll("details");

    detailsList.forEach(function (details) {
      var summary = details.querySelector(".faq-item__button");
      if (summary) {
        summary.setAttribute("aria-expanded", String(details.open));
      }

      details.addEventListener("toggle", function () {
        if (summary) {
          summary.setAttribute("aria-expanded", String(details.open));
        }

        if (details.open) {
          detailsList.forEach(function (other) {
            if (other !== details && other.open) {
              other.open = false;
            }
          });
        }
      });
    });
  });
})();
