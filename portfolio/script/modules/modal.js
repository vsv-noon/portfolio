const modal = document.querySelector(".modal");

const getScrollbarWidth = () => {
  let div = document.createElement("div");
  div.style.width = "100px";
  div.style.height = "100px";
  div.style.overflowY = "scroll";
  div.style.visibility = "hidden";
  document.body.append(div);
  let scrollbarWidth = div.offsetWidth - div.clientWidth;
  div.remove();

  return scrollbarWidth;
};

let scroll = getScrollbarWidth();

window.addEventListener("resize", () => {
  if (window.innerWidth > 780) {
    scroll = getScrollbarWidth();
  } else {
    scroll = 0;
  }
});

const showPopup = () => {
  const btns = document.querySelectorAll(".btn-price-card");

  btns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      modal.classList.add("visible");
      document.querySelector(".overlay").classList.add("overlay-on");
      document.body.style.overflow = "hidden";
      document.body.style.marginRight = `${scroll}px`;
    });
  });
};

document.addEventListener("click", (event) => {
  let target = event.target.closest(".modal-close-btn");
  let classes = event.target.classList;

  console.log(classes);
  if (target || classes.contains("overlay-on")) {
    modal.classList.remove("visible");
    document.querySelector(".overlay").classList.remove("overlay-on");
    setTimeout(() => {
      document.body.style.marginRight = `0px`;
      document.body.style.overflow = "";
    }, 500);
  }
});

export default showPopup;
