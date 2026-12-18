export const initializeUiHelpers = () => {
  const header = document.querySelector(".header");

  if (header instanceof HTMLElement) {
    const updateHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  const currentYear = document.querySelector("#current-year");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
};
