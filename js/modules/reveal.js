export const initializeRevealAnimation = () => {
  document.querySelectorAll("main > section:not(.hero)").forEach((element) => {
    element.classList.add("reveal");
  });

  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
};
