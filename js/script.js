/* =========================================================
   Portfolio — Alexandre ESSONGA
   Script principal
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Année automatique dans le pied de page ---------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Fermer le menu après clic sur un lien
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Indication de la rubrique active ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const setActive = (id) => {
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === "#" + id);
    });
  };
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- Bouton retour en haut ---------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 400);
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Données : 15 types de sites Web ---------- */
  const webTypes = [
    { icon: "🏢", title: "Sites vitrines", cat: "business",
      desc: "Présentation professionnelle de votre activité.",
      examples: "Entreprises, sociétés, cabinets professionnels, garages." },
    { icon: "🍽️", title: "Sites de restauration", cat: "commerce",
      desc: "Menus, galeries et informations pratiques.",
      examples: "Restaurants, bars, fast-foods, pâtisseries, traiteurs." },
    { icon: "🛒", title: "Sites e-commerce", cat: "commerce",
      desc: "Boutiques en ligne et paiement sécurisé.",
      examples: "Vêtements, téléphones, supermarchés, commerces en ligne." },
    { icon: "📅", title: "Sites de réservation", cat: "services",
      desc: "Prise de rendez-vous et réservations en ligne.",
      examples: "Hôtels, restaurants, salons de coiffure, agences de voyage." },
    { icon: "🏘️", title: "Sites immobiliers", cat: "business",
      desc: "Annonces et catalogues de biens immobiliers.",
      examples: "Agences immobilières, vente de terrains, locations." },
    { icon: "🎓", title: "Sites éducatifs", cat: "institution",
      desc: "Présentation d'établissements et plateformes de cours.",
      examples: "Écoles, universités, centres de formation, cours en ligne." },
    { icon: "🏥", title: "Sites médicaux", cat: "services",
      desc: "Information et prise de rendez-vous médicaux.",
      examples: "Cliniques, pharmacies, cabinets médicaux." },
    { icon: "🚚", title: "Sites transport et livraison", cat: "services",
      desc: "Réservation de billets et services de livraison.",
      examples: "Agences de transport, billetterie, livraison." },
    { icon: "💼", title: "Sites de recrutement", cat: "business",
      desc: "Offres d'emploi et dépôt de candidatures.",
      examples: "Publication d'offres, espace recruteurs, candidatures." },
    { icon: "🏛️", title: "Sites institutionnels", cat: "institution",
      desc: "Sites officiels et espaces d'information.",
      examples: "Administrations, associations, ONG, organisations." },
    { icon: "📊", title: "Sites de gestion d'entreprise", cat: "business",
      desc: "Outils de gestion interne et suivi d'activité.",
      examples: "Stocks, facturation, clients, employés." },
    { icon: "📰", title: "Blogs et sites d'actualités", cat: "institution",
      desc: "Publication d'articles et d'informations.",
      examples: "Journaux en ligne, magazines, plateformes d'information." },
    { icon: "🌍", title: "Sites touristiques", cat: "services",
      desc: "Présentation de destinations et circuits.",
      examples: "Agences de tourisme, circuits, hôtels, excursions." },
    { icon: "🎉", title: "Sites événementiels", cat: "services",
      desc: "Communication autour d'événements et billetterie.",
      examples: "Mariages, conférences, concerts, billetterie en ligne." },
    { icon: "⚙️", title: "Applications Web", cat: "business",
      desc: "Outils professionnels et plateformes de gestion.",
      examples: "Tableaux de bord, espaces clients, outils métiers." }
  ];

  const grid = document.getElementById("webTypesGrid");
  if (grid) {
    grid.innerHTML = webTypes
      .map(
        (t) => `
      <article class="card web-type-card" data-cat="${t.cat}">
        <div class="icon" aria-hidden="true">${t.icon}</div>
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
        <p class="examples"><strong>Exemples :</strong> ${t.examples}</p>
      </article>`
      )
      .join("");
  }

  /* ---------- Filtres des types de sites ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (filterBtns.length && grid) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        grid.querySelectorAll(".web-type-card").forEach((card) => {
          const show = filter === "all" || card.dataset.cat === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  /* ---------- Bouton "Voir les types de sites" (Service 1) ---------- */
  const openWebBtn = document.querySelector("[data-open-web-types]");
  if (openWebBtn) {
    openWebBtn.addEventListener("click", () => {
      const target = document.getElementById("web-types");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- Formulaire de contact : validation + anti-spam ---------- */
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  function setError(name, message) {
    const el = document.querySelector(`.error-msg[data-for="${name}"]`);
    if (el) el.textContent = message || "";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    // Limite simple de soumissions (anti-spam basique)
    let lastSubmit = 0;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.textContent = "";

      const now = Date.now();
      if (now - lastSubmit < 5000) {
        statusEl.textContent = "Veuillez patienter quelques secondes avant de renvoyer.";
        return;
      }

      // Honeypot : si rempli, on ignore silencieusement
      const honeypot = form.querySelector("#website");
      if (honeypot && honeypot.value.trim() !== "") return;

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      let valid = true;
      setError("name", "");
      setError("email", "");
      setError("subject", "");
      setError("message", "");

      if (name.length < 2) { setError("name", "Merci d'indiquer votre nom."); valid = false; }
      if (!isValidEmail(email)) { setError("email", "Adresse e-mail invalide."); valid = false; }
      if (subject.length < 2) { setError("subject", "Merci d'indiquer un objet."); valid = false; }
      if (message.length < 10) { setError("message", "Message trop court (10 caractères minimum)."); valid = false; }

      if (!valid) return;

      lastSubmit = now;
      const submitButton = form.querySelector('button[type="submit"]');
      const originalButtonText = submitButton ? submitButton.textContent : "";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Envoi en cours...";
      }
      statusEl.textContent = "Envoi du message en cours...";

      try {
        const response = await fetch(
          "https://formsubmit.co/ajax/essongapea.b.a@gmail.com",
          {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
          }
        );
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Erreur lors de l'envoi.");
        }

        form.reset();
        statusEl.textContent =
          "Votre message a été envoyé. Merci pour votre contact.";
      } catch (error) {
        statusEl.textContent =
          "Impossible d'envoyer le message pour le moment. " +
          "Vous pouvez me contacter directement par e-mail.";
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
        }
      }
    });
  }
})();