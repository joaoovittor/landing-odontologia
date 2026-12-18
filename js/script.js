import { initializeFaqAccordion } from "./modules/faq.js";
import { initializeMenu } from "./modules/menu.js";
import { initializeRevealAnimation } from "./modules/reveal.js";
import { initializeUiHelpers } from "./modules/ui-helpers.js";

document.addEventListener("DOMContentLoaded", () => {
  initializeMenu();
  initializeRevealAnimation();
  initializeFaqAccordion();
  initializeUiHelpers();
});
