/* ====== TES DONNÉES : modifie ici, la page se met à jour ====== */
const experiences = [{
    poste: true,
    date: "Février 2026 – Novembre 2026",
    icon: "database",
    titre: "Développeur bases de données SQL",
    org: "Freelance chez Alignerr (initiative liée à l'intelligence artificielle)",
    
    missions:[
        "Conçoit, écrit, optimise et maintient les requêtes, procédures et structures de bases de données relationnelles",
        "Évaluez les requêtes SQL générées par l’IA pour en vérifier la précision, les performances et les meilleures pratiques.",
        "Signalez les erreurs courantes dans les jointures, les filtres, les agrégations ou les hypothèses de schéma."
    ]
},{
    poste: true,
    date: "2024 – 2025",
    icon: "chart",
    titre: "Traitement et gestion de données",
    org: "Agence MIARINA avec FID, Fianarantsoa",

    missions:[
       "Collecte, contrôle et traitement des données de coresponsabilité du projet Vatsinankohonana.",
       "Mise à jour et fiabilisation des données du projet au sein de l'Agence MIARINA.",
       " Nettoyage et traitement : dédoublonner, normaliser, corriger les anomalies et enrichir les données."
    ]
},{
    poste: true,
    date: "2023 – 2024",
    icon: "code",
    titre: "Développeur web",
    org: "Agence de produit LFL",
    code_source: [" Code source: https://github.com/Joshmi-Michel/Gestion_stock_LFL"],
    // Racourci clavier pour le guillemet inverse est AltGr+7(è) ``
    missions:[
       ` Gérer le catalogue de produits:Enregistrer chaque produit avec sa référence, 
        sa désignation, sa catégorie, son prix, son fournisseur et son seuil d'alerte.
        Les informations sont ainsi uniformes et faciles à retrouver.`,
       `Suivre les mouvements de stock
        Entrées : réceptions de marchandises, retours clients.
        Sorties : ventes, livraisons, pertes ou casses.
        Chaque mouvement est daté et rattaché à l'utilisateur qui l'a effectué, ce qui garantit la traçabilité.`,
       `Alerter en cas de problème
        Prévenir automatiquement quand un produit atteint son seuil minimum  
        (risque de rupture) ou quand un stock dépasse un niveau excessif.`
    ]
},{
    poste: true,
    date: "2021 – 2022",
    icon: "map",
    titre: "Chargé de développement SIG",
    org: "Service SIG de la Région Haute Matsiatra, Fianarantsoa",
    code_source:["Code source: https://github.com/Joshmi-Michel/Occ_sol_SIG"],
    missions:[
       `Développement d'une plateforme web SIG dédié à la   cartographie, 
       au suivi et à la gestion des infrastructures hydroulique de la ville de Fianarantsoa.`,
       ` Analyse, conceptionet mise en oeuvre d'une base de données  géographique pour la gestion 
        et l'exploitation des données spaciales`,
    ]
},{
    poste: false,
    date: "2019 – 2020",
    icon: "pin",
    titre: "Stagiaire SIG, pour l'obtension du diplôme Master II",
    org: "Service SIG de la Région Haute Matsiatra, Fianarantsoa",

    missions:[
       "Acquisition et prétraitement des image satellitaires Sentinel2",
       "Faire une classification supervisée et non supervisée des images satellitaire",
       "Analyse diachronique et détection des changement d'occupation du sol",
       ` Production de cartes thématique et de statistiques spatiales.
        Interprétation et validation des résultats cartographique`,
        "Automatisation des traitement à l'aide d'un scripts Python"
    ]
},{
    poste: false,
    date: "2018 – 2019",
    icon: "code",
    titre: "Stagiaire – Développeur web",
    org: "ONG Bel Avenir, Fianarantsoa",
    
    missions:[
       `Developpement d'une plateforme web de gestion de bibliothèque intégrant la modélisation
        de la base de données, le suivi des resources documentaires et la gestion des comptes utilisateur`,
       " Analyse des besoin fonctionnels et technique",
    ]
},{
    poste: false,
    date: "2017 – 2018",
    icon: "code",
    titre: "Stagiaire – Développeur web",
    org: "Canal+ Ambalavao",

    missions:[
       `Mise en place d'un système informatisé de gestion des abonnements des client Canal+,
        suivi des souscription et la gestion des information clients`,
       " Analyse des besoin et définition des fonctionnelités",
       " Suivi des renouvellements d'abonnement"
    ]
},{
    poste: false,
    date: "Avril – Juin 2017",
    icon: "phone",
    titre: "Projet d'études – Application mobile",
    org: "EMIT Fianarantsoa",

    missions:[
       `Developpement application mobile permettant d'assurer le suivi et le controle d'assiduité des etudiants cycle Master à l'Emit`
    ]
},];

const formations = [{
    icon: "cap",
    titre: "Master professionnel, 2019–2020",
    lieu: "EMIT Fianarantsoa · Parcours Système d'information Géomatique et Décision",
},{
    icon: "cap",
    titre: "Licence professionnelle, 2017–2018",
    lieu: "EMIT Fianarantsoa · Parcours Développement d'Application Internet / Intranet",
},{
    icon: "book",
    titre: "Baccalauréat série C, 2015",
    lieu: "Lycée Ambatolampy 104",
},];

const competences = [{
    icon: "database",
    titre: "Gestion et administration des bases de données",
    texte: "SQL, MySQL, PostgreSQL, MongoDB, Géodatabases",
},{
    icon: "code",
    titre: "Programmation et technologies web",
    texte: "C, Java, Java EE, Python, JavaScript (Vue.js 3, React.js), PHP (Laravel, Symfony), jQuery, AJAX",
},{
    icon: "layers",
    titre: "Outils SIG et télédétection",
    texte:"Cartographie, traitement d'images satellitaires, télédétection, Quantum GIS (QGIS), Monteverdi, ArcGIS, Google Earth Engine",
},{
    icon: "branch",
    titre: "DevOps",
    texte: "Git / GitHub (gestion de versions), Docker (plateforme de conteneurisation)",
},{
    icon: "phone",
    titre: "Développement mobile",
    texte: "Android, Ionic Capacitor, Kotlin",
},{
    icon: "network",
    titre: "Modélisation et méthodologie",
    texte: "UML, MERISE, Agile, Scrum, cycle en V",
},];

      /* ====== ICÔNES (SVG intégrés, style trait) ====== */
const ICONS = {
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users:
        '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    cap: '<path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    database:
        '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    phone:
        '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    branch:
        '<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    layers:
        '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    network:
        '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4"/><path d="M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',
    chart:
        '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    briefcase:
        '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    award:
        '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.9 17 22l-5-3-5 3 1.5-8.1"/>',
    monitor:
        '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/>',
    location: `
        <svg 
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true">
            <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"></path>
            <circle cx="12" cy="10" r="2.5"></circle>
        </svg> `,
    language: `
        <svg 
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M3 12h18"></path>
            <path d="M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21"></path>
            <path d="M12 3c-2.5 2.5-3.8 5.5-3.8 9S9.5 18.5 12 21"></path>
        </svg>`,
    availability: `
        <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true">

            <circle cx="12" cy="12" r="9"></circle>
            <path d="m8 12 2.5 2.5L16 9"></path>
        </svg>`
};
const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const ic = (n) => `<i class="ic">${svg(n)}</i>`;

    /* ====== RENDU ====== */
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],);

const exp = (e) => `
    <li class="exp ${e.poste ? "poste" : ""}">
        <div class="tete">
            <span class="badge">${ic(e.icon)}</span>
            <div>
                <p class="date">${esc(e.date)}</p>
                <h4>${esc(e.titre)}</h4>
                <p class="org">${esc(e.org)}</p>
                <details>
                    <summary>Voir les missions</summary>
                    <ul class="missions">
                       ${(e.missions ?? []).map((m)    => `<li>${esc(m)}</li>`).join("")}
                       ${(e.code_source ?? []).map((m) => `<li>${esc(m)}</li>`).join("")}
                    </ul>
                </details>
            </div>
        </div>
    </li>`;

const moitie = Math.ceil(experiences.length / 2);

document.getElementById("colonnes").innerHTML = `<ol class="colonne">${experiences.slice(0, moitie).map(exp).join("")}</ol>` +
        `<ol class="colonne">${experiences.slice(moitie).map(exp).join("")}</ol>`;

document.getElementById("formations").innerHTML = formations.map((f) =>
            `<li><span class="badge">${ic(f.icon)}</span><div><strong>${esc(f.titre)}</strong><span>${esc(f.lieu)}</span></div></li>`,
).join("");

document.getElementById("competencesListe").innerHTML = competences.map((c) =>
    `<article class="skill-box"><span class="badge">${ic(c.icon)}</span><h3>${esc(c.titre)}</h3><p class="sub">${esc(c.texte)}</p></article>`,
).join("");



      /* Icônes des éléments statiques */
document.querySelectorAll("[data-ic]").forEach((el) => (el.innerHTML = svg(el.dataset.ic)));
