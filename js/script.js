const initializeMenu = () => {
  const menuToggle = document.querySelector(".header__menu-toggle");
  const navigation = document.querySelector("#navegacao-principal");

  if (!(menuToggle instanceof HTMLButtonElement) || !(navigation instanceof HTMLElement)) {
    console.error("Elementos do menu mobile não encontrados.");
    return;
  }

  const setMenuOpen = (isOpen) => {
    navigation.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("click", (event) => {
    if (
      navigation.classList.contains("is-open")
      && event.target instanceof Node
      && !navigation.contains(event.target)
      && !menuToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.matchMedia("(min-width: 64rem)").addEventListener("change", (event) => {
    if (event.matches) {
      setMenuOpen(false);
    }
  });
};

initializeMenu();
