const allAccordionTitles = document.querySelectorAll(".accordion-title");

const saveAccordionState = (activePanelIndex) => {
  sessionStorage.setItem("accordionState", activePanelIndex);
};

const loadAccordionState = () => {
  let storedState = sessionStorage.getItem("accordionState");

  if (storedState === "undefined") return;

  if (storedState !== null) {
    allAccordionTitles[storedState].classList.add("is-open");
  } else {
    allAccordionTitles[0].classList.add("is-open");
  }
};

window.addEventListener("DOMContentLoaded", loadAccordionState);

const accordion = () => {
  allAccordionTitles.forEach((title, index) => {
    title.addEventListener("click", () => {
      if (title.classList.contains("is-open")) {
        title.classList.remove("is-open");
        saveAccordionState();
      } else {
        const titlesPlusIsOpen = document.querySelectorAll(".is-open");
        titlesPlusIsOpen.forEach((titlePlusIsOpen) => {
          titlePlusIsOpen.classList.remove("is-open");
        });
        title.classList.add("is-open");
        saveAccordionState(index);
      }
    });
  });
};

export default accordion;
