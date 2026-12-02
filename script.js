const SITE_MODEL_KEY = "tolepar_site_model";

function applySiteModel(model) {
  const selected = model === "model-2" ? "model-2" : "model-1";
  document.body.classList.remove("model-1", "model-2");
  document.body.classList.add(selected);
}

function initSiteModelSwitcher() {
  const select = document.getElementById("siteModel");
  if (!select) return;

  const savedModel = localStorage.getItem(SITE_MODEL_KEY) || "model-1";
  applySiteModel(savedModel);
  select.value = savedModel === "model-2" ? "model-2" : "model-1";

  select.addEventListener("change", () => {
    const selected = select.value === "model-2" ? "model-2" : "model-1";
    applySiteModel(selected);
    localStorage.setItem(SITE_MODEL_KEY, selected);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initSiteModelSwitcher();

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("mainNav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});

document.querySelectorAll(".videos-exportados").forEach((gallery) => {
  gallery.addEventListener("toggle", () => {
    if (!gallery.open) return;
    gallery.querySelectorAll("video[data-poster]").forEach((video) => {
      video.poster = video.dataset.poster;
      video.removeAttribute("data-poster");
    });
  });
});
