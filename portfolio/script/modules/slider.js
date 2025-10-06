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
  };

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

    const startSlide = 7;
    let scrollPos = 0;

    for (let i = 0; i < startSlide - 1; i++) {
      scrollPos += slides[i].offsetWidth + 20;
    }

    sliderTrack.scrollLeft =
      scrollPos -
      sliderContainer.offsetWidth / 2 +
      slides[startSlide - 1].offsetWidth / 2 -
      100;
  };

  window.addEventListener("load", scrollToSlide);
  window.addEventListener("resize", scrollToSlide);

  let touchStart = 0;
  let touchStartScrollLeft = 0;
  let isTouching = false;

  sliderTrack.addEventListener("touchstart", (e) => {
    isTouching = true;
    touchStart = e.touches[0].clientX;
    touchStartScrollLeft = sliderTrack.scrollLeft;
  });

  sliderTrack.addEventListener("touchmove", (e) => {
    if (!isTouching) return;
    const currentX = e.touches[0].clientX;
    const deltaX = touchStart - currentX;
    sliderTrack.scrollLeft = touchStartScrollLeft + deltaX;
  });

  sliderTrack.addEventListener("touchend", () => {
    isTouching = false;
  });
};

export default slider;
