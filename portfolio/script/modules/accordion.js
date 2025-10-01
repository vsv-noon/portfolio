const accordion = () => {
  const allAccordionTitles = document.querySelectorAll(".accordion-title");

  allAccordionTitles.forEach((title) => {
    title.addEventListener("click", () => {
      if (title.classList.contains("is-open")) {
        title.classList.remove("is-open");
      } else {
        const titlesPlusIsOpen = document.querySelectorAll(".is-open");
        titlesPlusIsOpen.forEach((titlePlusIsOpen) => {
          titlePlusIsOpen.classList.remove("is-open");
        });
        title.classList.add("is-open");
      }
    });
  });
};

export default accordion;
