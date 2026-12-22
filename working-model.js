(function () {
  var section = document.getElementById("working-model");
  if (!section) {
    return;
  }

  var track = section.querySelector(".working-model__track");
  var slides = section.querySelectorAll(".working-model__slide");
  var indicators = section.querySelectorAll(".wm-indicator");
  var prevButton = section.querySelector(".wm-nav-button--prev");
  var nextButton = section.querySelector(".wm-nav-button--next");
  var slideCount = slides.length;
  var currentIndex = 0;
  var isTransitioning = false;
  var touchStartX = 0;
  var touchStartTime = 0;

  function updateSlide(index) {
    if (isTransitioning || index < 0 || index >= slideCount) {
      return;
    }

    isTransitioning = true;

    slides[currentIndex].setAttribute("aria-hidden", "true");
    slides[currentIndex].setAttribute("tabindex", "-1");
    indicators[currentIndex].setAttribute("aria-selected", "false");

    slides[index].setAttribute("aria-hidden", "false");
    slides[index].setAttribute("tabindex", "-1");
    indicators[index].setAttribute("aria-selected", "true");

    currentIndex = index;

    track.style.transform = "translateX(-" + index * 100 + "%)";

    prevButton.disabled = index === 0;
    nextButton.disabled = index === slideCount - 1;

    setTimeout(function () {
      isTransitioning = false;
    }, 420);
  }

  function goToNext() {
    if (currentIndex < slideCount - 1) {
      updateSlide(currentIndex + 1);
    }
  }

  function goToPrevious() {
    if (currentIndex > 0) {
      updateSlide(currentIndex - 1);
    }
  }

  prevButton.addEventListener("click", goToPrevious);
  nextButton.addEventListener("click", goToNext);

  indicators.forEach(function (indicator, index) {
    indicator.addEventListener("click", function () {
      updateSlide(index);
    });
    indicator.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        updateSlide(index);
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      goToPrevious();
    } else if (event.key === "ArrowRight") {
      goToNext();
    }
  });

  track.addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].clientX;
    touchStartTime = Date.now();
  });

  track.addEventListener("touchend", function (event) {
    var touchEndX = event.changedTouches[0].clientX;
    var touchEndTime = Date.now();
    var diffX = touchStartX - touchEndX;
    var diffTime = touchEndTime - touchStartTime;

    if (Math.abs(diffX) > 40 && diffTime < 300) {
      if (diffX > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }
  });

  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === slideCount - 1;
})();
