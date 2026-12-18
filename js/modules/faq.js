export const initializeFaqAccordion = () => {
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq__trigger");

    if (!(trigger instanceof HTMLElement)) {
      return;
    }

    trigger.addEventListener("click", () => {
      const shouldOpen = !item.classList.contains("is-open");

      faqItems.forEach((faqItem) => {
        const faqTrigger = faqItem.querySelector(".faq__trigger");
        const isOpen = faqItem === item && shouldOpen;

        faqItem.classList.toggle("is-open", isOpen);

        if (faqTrigger instanceof HTMLElement) {
          faqTrigger.setAttribute("aria-expanded", String(isOpen));

          const answerId = faqTrigger.getAttribute("aria-controls");
          const answer = answerId ? document.getElementById(answerId) : null;

          if (answer) {
            answer.setAttribute("aria-hidden", String(!isOpen));
          }
        }
      });
    });
  });
};
