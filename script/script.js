// Function to add the "navbarDark" class to the navbar on scroll
function handleNavbarScroll() {
    const header = document.querySelector(".navbar");
    window.onscroll = function () {
        const top = window.scrollY;
        if (top >= 100) {
            header.classList.add("navbarDark");
        } else {
            header.classList.remove("navbarDark");
        }
    };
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

// Function to dynamically create HTML elements from the JSON file
function createSkillsFromJSON() {
    const container = document.querySelector("#skills .container");
    let row = document.createElement("div");
    row.classList.add("row");

    // Load the JSON file
    fetch("data/skills.json")
        .then((response) => response.json())
        .then((data) => {
            // Iterate through the JSON data and create HTML elements
            data.forEach((item, index) => {
                const card = document.createElement("div");
                card.classList.add("col-lg-4", "mt-4");
                card.innerHTML = `
                    <div class="card skillsText">
                        <div class="card-body">
                            <img src="./images/${item.image}" alt="Illustration ${item.title}" />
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
        });
}

// Function to dynamically create HTML elements from the JSON file
function createPortfolioFromJSON() {
    const container = document.querySelector("#portfolio .container");
    let row = document.createElement("div");
    row.classList.add("row");

    // Load the JSON file
    fetch("data/portfolio.json")
        .then((response) => response.json())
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
        });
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
