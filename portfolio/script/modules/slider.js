const slider = () => {
  const sliderContainer = document.querySelector(".slider-container");
  const sliderTrack = document.querySelector(".slider-track");
  const leftHoverZone = document.querySelector(".hover-zone.left");
  const rightHoverZone = document.querySelector(".hover-zone.right");

  let scrollInterval = null;
  const scrollSpeed = 5;

  const startScrolling = (direction) => {
    if (scrollInterval) return;

    scrollInterval = setInterval(() => {
      if (direction === "left") {
        sliderTrack.scrollLeft -= scrollSpeed;
        if (sliderTrack.scrollLeft <= 0) {
          clearInterval(scrollInterval);
          scrollInterval = null;
        }
      } else {
        const maxScrollLeft = sliderTrack.scrollWidth - sliderTrack.clientWidth;
        sliderTrack.scrollLeft += scrollSpeed;
        if (sliderTrack.scrollLeft >= maxScrollLeft) {
          clearInterval(scrollInterval);
          scrollInterval = null;
        }
      }
    }, 20);
  }

  const stopScrolling = () => {
    clearInterval(scrollInterval);
    scrollInterval = null;
  };

  leftHoverZone.addEventListener("mouseover", () => startScrolling("left"));
  leftHoverZone.addEventListener("mouseout", stopScrolling);

  rightHoverZone.addEventListener("mouseover", () => startScrolling("right"));
  rightHoverZone.addEventListener("mouseout", stopScrolling);

  const scrollToSlide = (n) => {
    const slides = document.querySelectorAll(".slide");
    let scrollPos = 0;
    for (let i = 0; i < n - 1; i++) {
      scrollPos += slides[i].offsetWidth + 20;
    }

    sliderTrack.scrollLeft = scrollPos + 280;
  };

  window.addEventListener("load", () => scrollToSlide(4));
};

export default slider;
