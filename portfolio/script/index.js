import accordion from "./modules/accordion.js";
import burgerMenu from "./modules/burger-menu.js";
import showPopup from "./modules/modal.js";

window.addEventListener("DOMContentLoaded", () => {
  burgerMenu();
  accordion();
  showPopup();
});
