(() => {
  const config = window.DUNMARK_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const email = config.email || "hello@dunmark.co.ke";
  document.querySelectorAll("[data-email-link]").forEach(link => {
    link.textContent = email;
    link.href = `mailto:${email}`;
  });

  const phone = (config.whatsappNumber || "").replace(/\D/g, "");
  document.querySelectorAll("[data-whatsapp-link]").forEach(link => {
    if (phone) {
      link.textContent = config.whatsappDisplay || config.whatsappNumber;
      link.href = `https://wa.me/${phone}`;
      link.target = "_blank";
      link.rel = "noopener";
    } else {
      link.textContent = "Add your WhatsApp number in config.js";
      link.href = "#contact";
    }
  });

  const form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const reply = String(data.get("reply") || "").trim();
      const service = String(data.get("service") || "").trim();
      const details = String(data.get("details") || "").trim();
      const subject = encodeURIComponent(`DUNMARK project enquiry — ${service}`);
      const body = encodeURIComponent(
        `Hello DUNMARK,\n\nI'd like to enquire about: ${service}\n\nName: ${name}\nContact: ${reply}\n\nProject details:\n${details}\n\nThank you.`
      );
      const recipient = config.email || "hello@dunmark.co.ke";
      const status = document.querySelector(".form-status");
      if (status) status.textContent = "Opening your email app with the enquiry...";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
})();
