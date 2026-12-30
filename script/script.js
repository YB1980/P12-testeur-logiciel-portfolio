// Ajoute la classe "navbarDark" à la navbar dès 100 px de scroll.
// L'état est aussi calculé au chargement (rechargement au milieu de la page).
function handleNavbarScroll() {
    const header = document.querySelector(".navbar");
    const update = () => {
        header.classList.toggle("navbarDark", window.scrollY >= 100);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
}

// Referme le menu mobile après un clic sur un lien
function handleNavbarCollapse() {
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const menu = document.getElementById("navbarSupportedContent");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
            }
        });
    });
}

// Charge un fichier JSON et lève une erreur si la réponse n'est pas valide
function loadJSON(url) {
    return fetch(url).then((response) => {
        if (!response.ok) {
            throw new Error(`${url} : erreur ${response.status}`);
        }
        return response.json();
    });
}

// Affiche un message dans la section si le contenu ne peut pas être chargé
function showLoadError(container, error) {
    console.error(error);
    const message = document.createElement("p");
    message.classList.add("text-center", "mt-4");
    message.setAttribute("role", "alert");
    message.textContent = "Ce contenu est momentanément indisponible.";
    container.appendChild(message);
}

// Function to dynamically create HTML elements from the JSON file
function createSkillsFromJSON() {
    const container = document.querySelector("#skills .container");
    let row = document.createElement("div");
    row.classList.add("row");

    loadJSON("data/skills.json")
        .then((data) => {
            // Iterate through the JSON data and create HTML elements
            data.forEach((item, index) => {
                const card = document.createElement("div");
                card.classList.add("col-lg-4", "mt-4");
                card.innerHTML = `
                    <div class="card skillsText">
                        <div class="card-body">
                            <img src="images/${item.image}" alt="Illustration ${item.title}" />
                            <h3 class="card-title mt-3">${item.title}</h3>
                            <p class="card-text mt-3">${item.text}</p>
                        </div>
                    </div>
                `;

                // Append the card to the current row
                row.appendChild(card);

                // If the index is a multiple of 3 or it's the last element, create a new row
                if ((index + 1) % 3 === 0 || index === data.length - 1) {
                    container.appendChild(row);
                    row = document.createElement("div");
                    row.classList.add("row");
                }
            });
        })
        .catch((error) => showLoadError(container, error));
}

// Function to dynamically create HTML elements from the JSON file
function createPortfolioFromJSON() {
    const container = document.querySelector("#portfolio .container");
    let row = document.createElement("div");
    row.classList.add("row");

    loadJSON("data/portfolio.json")
        .then((data) => {
            // Iterate through the JSON data and create HTML elements
            data.forEach((item, index) => {
                const card = document.createElement("div");
                card.classList.add("col-lg-4", "mt-4");
                card.innerHTML = `
                    <div class="card portfolioContent">
                    <img class="card-img-top"
                        src="images/${item.image}"
                        alt="Aperçu du projet ${item.title}"
                        width="${item.width}"
                        height="${item.height}"
                        loading="lazy"
                        decoding="async">
                    <div class="card-body">
                        <h3 class="card-title">${item.title}</h3>
                        <p class="card-text">${item.text}</p>
                        <div class="text-center">
                            <button type="button" class="btn btn-success"
                                data-bs-toggle="modal" data-bs-target="#projectModal"
                                data-index="${index}">En savoir plus</button>
                        </div>
                    </div>
                </div>
                `;

                // Append the card to the current row
                row.appendChild(card);

                // If the index is a multiple of 3 or it's the last element, create a new row
                if ((index + 1) % 3 === 0 || index === data.length - 1) {
                    container.appendChild(row);
                    row = document.createElement("div");
                    row.classList.add("row");
                }
            });

            // Une fois les cartes créées, on branche la modale
            setupProjectModal(data);
        })
        .catch((error) => showLoadError(container, error));
}

// Remplit la modale avec les données du projet cliqué
function setupProjectModal(projects) {
    const modal = document.getElementById("projectModal");
    const title = document.getElementById("projectModalTitle");
    const description = document.getElementById("projectModalDescription");
    const github = document.getElementById("projectModalGithub");
    const site = document.getElementById("projectModalSite");

    modal.addEventListener("show.bs.modal", (event) => {
        const project = projects[event.relatedTarget.dataset.index];

        title.textContent = project.title;
        description.textContent = project.description;

        // Masque le bouton si le lien n'existe pas encore
        [[github, project.github], [site, project.site]].forEach(([el, url]) => {
            if (url) {
                el.href = url;
                el.classList.remove("d-none");
            } else {
                el.removeAttribute("href");
                el.classList.add("d-none");
            }
        });
    });

    // Libère le focus avant que Bootstrap ne pose aria-hidden="true"
    modal.addEventListener("hide.bs.modal", () => {
        const active = document.activeElement;
        if (active && modal.contains(active)) {
            active.blur();
        }
    });
}

// Call the functions to execute the code
handleNavbarScroll();
handleNavbarCollapse();
createSkillsFromJSON();
createPortfolioFromJSON();
