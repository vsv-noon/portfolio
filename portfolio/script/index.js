import accordion from "./modules/accordion.js";
import burgerMenu from "./modules/burger-menu.js";
import showPopup from "./modules/modal.js";
import slider from "./modules/slider.js";

window.addEventListener("DOMContentLoaded", () => {
  burgerMenu();
  accordion();
  showPopup();
  slider();
});
