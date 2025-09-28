const burgerMenu = () => {
  const burgerMenuButton = document.querySelector(".burger-button");
  const burgerMenu = document.querySelector(".header-navlist");

  const closeBurgerMenu = () => {
    document.body.classList.remove("lock");
    burgerMenu.classList.remove("navlist-open");
    burgerMenuButton.classList.remove("menu-active");
  };

  burgerMenuButton.addEventListener("click", () => {
    burgerMenuButton.classList.toggle("menu-active");
    burgerMenu.classList.toggle("navlist-open");
    document.body.classList.toggle("lock");
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });

  document.addEventListener("click", (event) => {
    if (
      (!burgerMenu.contains(event.target) &&
        event.target !== burgerMenuButton) ||
      event.target.classList.contains("nav-link")
    ) {
      closeBurgerMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (
      window.innerWidth > 768 &&
      burgerMenu.classList.contains("navlist-open")
    ) {
      closeBurgerMenu();
    }
  });
};

export default burgerMenu;
