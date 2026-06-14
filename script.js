const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
const dialog = document.querySelector("[data-project-dialog]");
const dialogImage = document.querySelector("[data-dialog-image]");
const dialogTitle = document.querySelector("[data-dialog-title]");
const dialogLocation = document.querySelector("[data-dialog-location]");
const dialogSummary = document.querySelector("[data-dialog-summary]");
const closeDialog = document.querySelector("[data-close-dialog]");
const quoteForm = document.querySelector("#quote-form");

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

projectCards.forEach((card) => {
  const openButton = card.querySelector("[data-open-project]");

  openButton?.addEventListener("click", () => {
    dialogImage.src = card.dataset.image;
    dialogImage.alt = card.querySelector("img")?.alt || "";
    dialogTitle.textContent = card.dataset.title || "";
    dialogLocation.textContent = card.dataset.location || "";
    dialogSummary.textContent = card.dataset.summary || "";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      document.body.classList.add("is-locked");
      return;
    }

    window.open(card.dataset.image, "_blank", "noopener");
  });
});

closeDialog?.addEventListener("click", () => {
  dialog.close();
});

dialog?.addEventListener("close", () => {
  document.body.classList.remove("is-locked");
});

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(quoteForm);
  const name = data.get("Nom") || "Projet";
  const subject = encodeURIComponent(`Demande de projet - ${name}`);
  const body = encodeURIComponent(
    Array.from(data.entries())
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n")
  );

  window.location.href = `mailto:info@station11.ca?subject=${subject}&body=${body}`;
});
