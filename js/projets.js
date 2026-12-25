(function () {
  "use strict";

  const projects = [
    {
      title: "CASTELLO RESTAURANT",
      image: "../../captures-projet/castello-restaurant.svg",
      imageAlt: "Illustration originale du projet Castello Restaurant",
      status: "Projet réalisé",
      categories: ["web"],
      categoryLabels: ["Site web"],
      description: "Site de restaurant avec présentation de l’établissement et des produits, accompagné d’un panier et d’une liste de favoris.",
      details: [
        "Le dépôt contient une interface de panier et de favoris qui s’appuie sur le stockage local du navigateur.",
        "Le parcours de commande n’est pas relié à un serveur ni à un paiement en ligne ; plusieurs éléments de la fenêtre de commande sont incomplets dans le code."
      ],
      technologies: "Technologies : HTML, CSS et JavaScript.",
      liveUrl: "",
      githubUrl: "https://github.com/Alex132006/castello-new"
    },
    {
      title: "GALA CONGOLISATION",
      image: "../../captures-projet/gala-congolisation.svg",
      imageAlt: "Illustration originale du site événementiel Gala Congolisation",
      status: "Site événementiel",
      categories: ["web", "professional"],
      categoryLabels: ["Site web", "Projet professionnel"],
      description: "Site du Gala Congolisation présentant les formules Single et Couple et leurs tarifs.",
      details: [
        "Les visiteurs peuvent consulter les deux formules et renseigner leurs informations via le parcours de réservation.",
        "Le code utilise un service d’envoi d’e-mails ; les liens de paiement et leur confirmation ne démontrent pas une validation bancaire réelle."
      ],
      technologies: "Technologies : HTML5, CSS3, JavaScript, EmailJS.",
      liveUrl: "https://gala-congolisation.vercel.app/",
      githubUrl: "https://github.com/Alex132006/Gala-congolisation"
    },
    {
      title: "E.M.A RESTAURANT",
      image: "../../captures-projet/ema-restaurant.svg",
      imageAlt: "Illustration originale du projet E.M.A Restaurant",
      status: "Site en ligne",
      categories: ["web"],
      categoryLabels: ["Site web"],
      description: "Site de restaurant déployé présentant l’établissement, ses spécialités, sa galerie et une page de réservation.",
      details: [
        "Le formulaire de réservation vérifie les informations dans le navigateur et affiche un message de confirmation local.",
        "Le code ne transmet pas la demande à un serveur ; la réservation reste à confirmer par l’équipe du restaurant."
      ],
      technologies: "Technologies : HTML, CSS et JavaScript, avec Font Awesome et Google Fonts.",
      liveUrl: "https://emarestaurant.netlify.app/",
      githubUrl: "https://github.com/Alex132006/E.M.A-Restaurant"
    },
    {
      title: "CONGO CLEAN",
      image: "../../captures-projet/congo-clean.svg",
      imageAlt: "Illustration originale du site vitrine Congo Clean",
      status: "Site vitrine déployé",
      categories: ["web", "professional"],
      categoryLabels: ["Site web", "Projet professionnel"],
      description: "Site vitrine développé par EMA TECH pour CONGO CLEAN, entreprise de nettoyage basée à Brazzaville.",
      details: [
        "Le site présente l’entreprise, ses services, des tarifs indicatifs, des témoignages, une galerie, les zones desservies et les coordonnées.",
        "Les formulaires de réservation et de devis sont présents, mais leur envoi n’est pas relié à une API déployée. L’interface d’administration du dépôt n’est pas connectée aux données en production.",
        "Le dépôt contient un backend Node.js / Express et un schéma MySQL, non reliés au site publié."
      ],
      technologies: "Technologies du site publié : HTML5, CSS3, JavaScript natif. Dépôt : Node.js, Express et MySQL.",
      liveUrl: "https://congoclean.netlify.app/",
      githubUrl: "https://github.com/Alex132006/congoclean"
    },
    {
      title: "EMA TRANS",
      image: "../../captures-projet/ema-trans.svg",
      imageAlt: "Illustration originale du concept d’application EMA TRANS",
      status: "En conception",
      categories: ["application"],
      categoryLabels: ["Application"],
      description: "Concept d’application multiservices imaginé autour de plusieurs profils d’utilisateurs.",
      details: [
        "La gestion des comptes, des rôles, des services et un tableau de bord sont des pistes fonctionnelles envisagées, pas des fonctions déployées vérifiées.",
        "Aucun dépôt de code ni démonstration publique n’a été communiqué."
      ],
      technologies: "React et Firebase sont des technologies étudiées ; leur utilisation dans une application réalisée n’est pas confirmée.",
      liveUrl: "",
      githubUrl: ""
    },
    {
      title: "GABOMA NEW YEAR GALA 2026",
      image: "../../captures-projet/gaboma-new-year-gala.svg",
      imageAlt: "Illustration originale du projet événementiel Gaboma New Year Gala",
      status: "Projet réalisé",
      categories: ["web", "professional"],
      categoryLabels: ["Site web", "Projet professionnel"],
      description: "Plateforme événementielle conçue pour la communauté gabonaise à Tver, en Russie, autour de billets Standard et Premium.",
      details: [
        "Le site présente les catégories de billets et leur contenu, recueille les informations des participants et comprend un espace d’administration.",
        "Les liens de paiement bancaire sont présents, mais une redirection ou une confirmation visuelle ne prouve pas qu’un paiement a été validé par la banque."
      ],
      technologies: "Technologies : HTML5, CSS3, JavaScript, EmailJS.",
      liveUrl: "https://gaboma-new-year.vercel.app/",
      githubUrl: "https://github.com/Alex132006/gaboma-new-year"
    }
  ];

  const grid = document.getElementById("projectsGrid");
  const filters = document.querySelectorAll(".project-filter");
  const count = document.getElementById("projectsCount");
  const emptyState = document.getElementById("projectsEmpty");
  const dialog = document.getElementById("projectDialog");
  if (!grid || !dialog) return;

  const createLink = (url, label, className) => {
    if (!url) return null;
    const link = document.createElement("a");
    link.className = className;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    return link;
  };

  const titleEl = document.getElementById("dialogTitle");
  const statusEl = document.getElementById("dialogStatus");
  const descriptionEl = document.getElementById("dialogDescription");
  const detailsEl = document.getElementById("dialogDetails");
  const techEl = document.getElementById("dialogTech");
  const actionsEl = document.getElementById("dialogActions");
  let lastTrigger = null;

  function showDetails(project, trigger) {
    titleEl.textContent = project.title;
    statusEl.textContent = project.status;
    descriptionEl.textContent = project.description;
    techEl.textContent = project.technologies;
    detailsEl.replaceChildren();
    project.details.forEach((detail) => {
      const item = document.createElement("li");
      item.textContent = detail;
      detailsEl.appendChild(item);
    });
    actionsEl.replaceChildren();
    const liveLink = createLink(project.liveUrl, "Voir le projet", "btn btn-outline btn-small");
    const codeLink = createLink(project.githubUrl, "Code source", "btn btn-ghost btn-small");
    if (liveLink) actionsEl.appendChild(liveLink);
    if (codeLink) actionsEl.appendChild(codeLink);
    lastTrigger = trigger;
    dialog.showModal();
  }

  const makeCard = (project, index) => {
    const card = document.createElement("article");
    card.className = "card project-card catalog-card";
    card.dataset.categories = project.categories.join(" ");
    card.style.animationDelay = `${Math.min(index * 55, 275)}ms`;

    const image = document.createElement("img");
    image.className = "catalog-cover";
    image.src = project.image;
    image.alt = project.imageAlt;
    image.width = 720;
    image.height = 420;
    image.loading = "lazy";
    image.decoding = "async";
    card.appendChild(image);

    const body = document.createElement("div");
    body.className = "project-body";
    const status = document.createElement("span");
    status.className = "badge";
    status.textContent = project.status;
    body.appendChild(status);

    const title = document.createElement("h3");
    title.textContent = project.title;
    body.appendChild(title);

    const description = document.createElement("p");
    description.className = "catalog-description";
    description.textContent = project.description;
    body.appendChild(description);

    const categoryList = document.createElement("div");
    categoryList.className = "catalog-meta";
    project.categoryLabels.forEach((label) => {
      const tag = document.createElement("span");
      tag.className = "catalog-category";
      tag.textContent = label;
      categoryList.appendChild(tag);
    });
    body.appendChild(categoryList);

    const actions = document.createElement("div");
    actions.className = "project-actions";
    const liveLink = createLink(project.liveUrl, "Voir le projet", "btn btn-outline btn-small");
    const codeLink = createLink(project.githubUrl, "Code source", "btn btn-ghost btn-small");
    if (liveLink) actions.appendChild(liveLink);
    if (codeLink) actions.appendChild(codeLink);

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "project-details";
    detailsButton.textContent = "Détails";
    detailsButton.setAttribute("aria-haspopup", "dialog");
    detailsButton.addEventListener("click", () => showDetails(project, detailsButton));
    actions.appendChild(detailsButton);
    body.appendChild(actions);
    card.appendChild(body);
    return card;
  };

  grid.replaceChildren(...projects.map(makeCard));
  count.textContent = `${projects.length} projets`;

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visible = 0;
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      grid.querySelectorAll(".catalog-card").forEach((card) => {
        const matches = filter === "all" || card.dataset.categories.split(" ").includes(filter);
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      count.textContent = `${visible} ${visible === 1 ? "projet" : "projets"}`;
      emptyState.hidden = visible !== 0;
    });
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (lastTrigger) lastTrigger.focus();
  });
})();
