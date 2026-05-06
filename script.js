// ─── Preloader ────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.style.display = "none";
  }

  // ─── Dark Mode ──────────────────────────────────────────────────────────────
  const darkModeButton = document.getElementById("dark-mode-button");

  if (darkModeButton) {
    const applyDarkMode = () => {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
      darkModeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';
      document.body.style.backgroundColor = "rgba(50, 50, 50, 0.95)";
      document.body.style.color = "white";
    };

    const applyLightMode = () => {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
      darkModeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };

    const currentTheme = sessionStorage.getItem("theme");
    if (currentTheme === "dark") {
      applyDarkMode();
    } else {
      applyLightMode();
    }

    darkModeButton.addEventListener("click", () => {
      if (document.body.classList.contains("dark-mode")) {
        sessionStorage.setItem("theme", "light");
        applyLightMode();
      } else {
        sessionStorage.setItem("theme", "dark");
        applyDarkMode();
      }
    });
  }
});

// ─── GTranslate Widget ────────────────────────────────────────────────────────
// Only inject the translator script if the wrapper element exists on this page.
const translateWrapper = document.querySelector(".gtranslate_wrapper");
if (translateWrapper) {
  window.gtranslateSettings = {
    default_language: "en",
    detect_browser_language: true,
    wrapper_selector: ".gtranslate_wrapper",
  };

  const script = document.createElement("script");
  script.src = "https://cdn.gtranslate.net/widgets/latest/float.js";
  script.defer = true;
  document.body.appendChild(script);
}

// ─── Active Nav Link ──────────────────────────────────────────────────────────
function changeContent(page) {
  const links = document.querySelectorAll(".menu ul li a");
  links.forEach((link) => link.classList.remove("active"));

  const activeLink = document.getElementById(page + "-link");
  if (activeLink) {
    activeLink.classList.add("active");
  }
}

// ─── Language-based Text Visibility ───────────────────────────────────────────
// Only run if the target element exists on this page (index.html only).
window.addEventListener("load", function () {
  const currentPage = window.location.pathname.split("/").pop().replace(".html", "");
  if (currentPage) {
    changeContent(currentPage);
  }

  // Letter drop animation
  const letters = document.querySelectorAll(".letter");
  letters.forEach((letter, index) => {
    letter.style.animationDelay = `${index * 0.1}s`;
  });

  // Language-based heading visibility — guarded: element only exists on index.html
  const ambuFlowText = document.querySelector(
    ".main_heading h2[data-link_h2='JeevanPath...']"
  );
  if (ambuFlowText) {
    const currentLanguage =
      (window.gtranslateSettings && window.gtranslateSettings.current_language) || "en";
    if (currentLanguage === "gu" || currentLanguage === "hi") {
      ambuFlowText.style.display = "none";
    } else {
      ambuFlowText.style.display = "block";
    }
  }
});

// ─── Translator Toggle ────────────────────────────────────────────────────────
// Guarded: only runs if both elements exist on the page.
const translateBtn = document.getElementById("translateBtn");
const gTranslate = document.getElementById("gTranslate");

if (translateBtn && gTranslate) {
  translateBtn.addEventListener("click", () => {
    gTranslate.style.display =
      gTranslate.style.display === "none" ? "block" : "none";
  });

  document.addEventListener("click", (event) => {
    if (
      !gTranslate.contains(event.target) &&
      event.target !== translateBtn
    ) {
      gTranslate.style.display = "none";
    }
  });
}

// ─── Newsletter Form ──────────────────────────────────────────────────────────
// Guarded: only runs if the form exists on the page.
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailInput = document.getElementById("email");
    const confirmationMessage = document.getElementById("confirmation-message");

    if (!emailInput || !confirmationMessage) return;

    const email = emailInput.value;
    if (!email) return;

    confirmationMessage.textContent =
      "Thank you for subscribing! Please check your email for further instructions.";
    confirmationMessage.classList.remove("hidden");
    emailInput.value = "";
  });
}

// ─── Accordion ────────────────────────────────────────────────────────────────
// Guarded: only runs if accordions exist on the page.
const accordions = document.querySelectorAll(".accordion");
if (accordions.length > 0) {
  accordions.forEach((accordion, index) => {
    const header = accordion.querySelector(".accordion__header");
    const content = accordion.querySelector(".accordion__content");
    const icon = accordion.querySelector(".accordion__icon i");

    if (!header || !content || !icon) return;

    header.addEventListener("click", () => {
      const isOpen = content.style.height === `${content.scrollHeight}px`;

      accordions.forEach((a, i) => {
        const c = a.querySelector(".accordion__content");
        const ic = a.querySelector(".accordion__icon i");
        if (!c || !ic) return;

        if (i === index) {
          c.style.height = isOpen ? "0px" : `${c.scrollHeight}px`;
          ic.classList.toggle("ri-add-line", isOpen);
          ic.classList.toggle("ri-subtract-fill", !isOpen);
        } else {
          c.style.height = "0px";
          ic.classList.add("ri-add-line");
          ic.classList.remove("ri-subtract-fill");
        }
      });
    });
  });
}

// ─── Back to Top Button ───────────────────────────────────────────────────────
// Guarded: only runs if the button exists on the page.
const backToTopButton = document.getElementById("back-to-top");
if (backToTopButton) {
  window.addEventListener("scroll", function () {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
      backToTopButton.style.display = "block";
    } else {
      backToTopButton.style.display = "none";
    }
  });
}
