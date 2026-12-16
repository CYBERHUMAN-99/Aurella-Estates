/* ==========================================
   AURELLE ESTATES — INTERACTIVE FEATURES
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const whatsappNumber = "2349138270628";

  // Mobile navigation
  const menuToggle = document.querySelector("#menu-toggle");
  const mainNavigation = document.querySelector("#main-navigation");

  if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNavigation.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    mainNavigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNavigation.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Footer year
  const currentYear = document.querySelector("#current-year");
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  // Filter the local demonstration property cards
  const searchForm = document.querySelector("#property-search-form");
  const propertyCards = [...document.querySelectorAll(".property-card")];
  const noResults = document.querySelector("#no-results");

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const location = document.querySelector("#location-filter").value;
      const type = document.querySelector("#type-filter").value;
      const budget = document.querySelector("#budget-filter").value;
      let visibleCount = 0;

      propertyCards.forEach((card) => {
        const matchesLocation = location === "all" || card.dataset.location === location;
        const matchesType = type === "all" || card.dataset.type === type;
        const price = Number(card.dataset.price);
        const currency = card.dataset.currency;
        let matchesBudget = true;

        // Budget ranges are intentionally currency-specific for this demo.
        if (budget === "under-200m") matchesBudget = currency === "NGN" && price < 200000000;
        if (budget === "200m-400m") matchesBudget = currency === "NGN" && price >= 200000000 && price <= 400000000;
        if (budget === "under-750k") matchesBudget = currency === "GBP" && price < 750000;
        if (budget === "750k-3m") matchesBudget = currency === "AED" && price >= 750000 && price <= 3000000;

        const shouldShow = matchesLocation && matchesType && matchesBudget;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (noResults) noResults.hidden = visibleCount !== 0;
    });
  }

  // Property-specific enquiry buttons open WhatsApp with a prepared message.
  document.querySelectorAll(".enquire-button").forEach((button) => {
    button.addEventListener("click", () => {
      const propertyName = button.dataset.property;
      const message = `Hello Aurelle Estates, I would like to make an enquiry about the ${propertyName}. Please share more information.`;
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  });

  // Contact form: validate details, prepare a WhatsApp message, and let the visitor send it.
  const enquiryForm = document.querySelector("#property-enquiry-form");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!enquiryForm.reportValidity()) return;

      const formData = new FormData(enquiryForm);
      const name = formData.get("name").trim();
      const email = formData.get("email").trim();
      const phone = formData.get("phone").trim();
      const interest = formData.get("interest");
      const budget = formData.get("budget").trim() || "Not specified";
      const message = formData.get("message").trim() || "No additional details provided.";

      const whatsappMessage = [
        "Hello Aurelle Estates, I would like to make a property enquiry.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Interest: ${interest}`,
        `Preferred budget: ${budget}`,
        `Additional details: ${message}`
      ].join("\n");

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});
