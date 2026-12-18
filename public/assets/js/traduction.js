
// =====================================
// SYSTEME DE TRADUCTION MULTILINGUE
// FRANCAIS - ANGLAIS - MALAGASY - ALLEMAND - POLONAIS
// =====================================

const translations = {

    // ================= FRANCAIS =================
    fr: {
        btn_trad: "Traduction",
        nav_about: "À propos",
        nav_qualification:"Qualification",
        nav_experience:"Expérience",
        nav_parcours:"Parcours",
        nav_competence:"Compétences",
        nav_reference:"Références",
        nav_contact:"Contact",
 
        role: "Géomaticien et développeur d'applications, spécialisé dans la gestion des données",
        btn_contact:"Me contacter",
        btn_experience: "Voir mes expériences",
        paragraph1:"Titulaire d’un Master professionnel de l’École de Management et d’Innovation Technologique (EMIT) de Fianarantsoa, je souhaite mettre mes compétences en systèmes d’information géographique, en développement web et en gestion des données au service de votre organisation. Particulièrement motivé par le développement mobile, je m’intéresse à la conception d’applications pratiques, accessibles et adaptées aux besoins des utilisateurs.",
        paragraph2:"Curieux et déterminé, je suis prêt à approfondir mes compétences, à m’investir pleinement dans de nouveaux projets et à relever les défis qui me permettront de contribuer à la réalisation de solutions mobiles innovantes.",
        diplom:"Diplôme",
        master:"Master professionnel, EMIT",
        langue:"Langues",
        langueList:"Malagasy, French, English",

    },

    // ================= ANGLAIS =================
    en: {
        btn_trad: "Translate",
        nav_about: "About",
        nav_qualification:"Qualification",
        nav_experience:"Experience",
        nav_parcours:"Course",
        nav_competence:"Skills",
        nav_reference:"References",
        nav_contact:"Contact",
        
        role: "Geomatics specialist and application developer, specialized in data management",
        btn_contact:"Contact", 
        btn_experience: "View my experience",  
        paragraph1:"Holding a Professional Master’s degree from the School of Management and Technological Innovation (EMIT) in Fianarantsoa, I would like to put my skills in geographic information systems, web development, and data management at the service of your organization. Particularly motivated by mobile development, I am interested in designing practical, accessible applications tailored to users’ needs.",
        paragraph2:"Curious and determined, I am ready to further develop my skills, fully commit myself to new projects, and take on challenges that will enable me to contribute to the creation of innovative mobile solutions.",
        diplom:"Degree",
        master:"Professional Master's degree, EMIT",
        langue:"Languages",
        langueList:"Malagasy, French, English",
    },
    // ======================================= ALLEMAND ==========================================================
    de: {
        btn_trad: "Startseite",
        nav_about: "Über mich",
        nav_qualification:"Qualifikation",
        nav_experience:"Erfahrung",
        nav_parcours:"Werdegang",
        nav_competence:"Kompetenzen",
        nav_reference:"Referenzen",
        nav_contact:"Kontakt",
        
        role: "Geomatiker und Anwendungsentwickler mit Spezialisierung auf Datenmanagement",
        btn_contact:"Kontaktieren Sie mich", 
        btn_experience: "Meine Erfahrungen ansehen",
        paragraph1:"Mit einem beruflichen Masterabschluss der Hochschule für Management und technologische Innovation (EMIT) in Fianarantsoa möchte ich meine Kenntnisse in geografischen Informationssystemen, Webentwicklung und Datenmanagement in den Dienst Ihrer Organisation stellen. Besonders motiviert im Bereich der mobilen Entwicklung interessiere ich mich für die Konzeption praktischer und zugänglicher Anwendungen, die auf die Bedürfnisse der Nutzer zugeschnitten sind.",
        paragraph2:"Neugierig und entschlossen bin ich bereit, meine Kenntnisse weiter zu vertiefen, mich voll und ganz in neue Projekte einzubringen und Herausforderungen anzunehmen, die es mir ermöglichen, zur Entwicklung innovativer mobiler Lösungen beizutragen.",
        diplom:"Abschluss",
        master:"Beruflicher Masterabschluss, EMIT",
        langue:"Sprachen",
        langueList:"Malagasy, Französisch, Englisch",
    },
    //============================================ POLONAIS ============================================================================
    pl: {
        btn_trad: "tłumaczenie",
        nav_about: "O mnie",
        nav_qualification:"Kwalifikacje",
        nav_experience:"Doświadczenie",
        nav_parcours:"Kurs",
        nav_competence:"Kompetencje",
        nav_reference:"Bibliografia",
        nav_contact:"Kontakt",
        
        role: "Specjalista geomatyki i programista aplikacji, specjalizujący się w zarządzaniu danymi",
        btn_contact:"Skontaktuj się ze mną", 
        btn_experience: "Zobacz moje doświadczenie",
        paragraph1:"Posiadając tytuł zawodowy magistra uzyskany w Wyższej Szkole Zarządzania i Innowacji Technologicznych (EMIT) w Fianarantsoa, chciałbym wykorzystać swoje umiejętności w zakresie systemów informacji geograficznej, tworzenia stron internetowych oraz zarządzania danymi na rzecz Państwa organizacji. Szczególnie zmotywowany rozwojem aplikacji mobilnych interesuję się projektowaniem praktycznych i dostępnych aplikacji, dostosowanych do potrzeb użytkowników. ",
        paragraph2:"Ciekawy świata i zdeterminowany jestem gotów pogłębiać swoje umiejętności, w pełni zaangażować się w nowe projekty oraz podejmować wyzwania, które pozwolą mi przyczynić się do tworzenia innowacyjnych rozwiązań mobilnych.",
        diplom:"Wykształcenie",
        master:"Magister zawodowy, EMIT",
        langue:"Języki",
        langueList:"Malagasy, francuski, angielski",
    }
};
//
// ================================
// GESTION DES LANGUES
// ================================

function changeLanguage(language) {

    // Vérifier si la langue existe
    if (!translations[language]) {
        language = "fr";
    }

    // Changer la langue du document HTML
    document.documentElement.lang = language;

    // Traduire les textes
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;
        const translation = translations[language][key];

        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    // Traduire les placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;
        const translation = translations[language][key];

        if (translation !== undefined) {
            element.placeholder = translation;
        }
    });

    // Mémoriser la langue sélectionnée
    try {
        localStorage.setItem("portfolioLanguage", language);
    } catch (error) {
        console.warn("Impossible de sauvegarder la langue :", error);
    }

    // Mettre à jour le sélecteur
    const languageSelect = document.getElementById("languageSelect");

    if (languageSelect) {
        languageSelect.value = language;
    }
}

// ================================
// INITIALISATION
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const languageSelect = document.getElementById("languageSelect");

    // Récupérer la langue sauvegardée
    let savedLanguage = "fr";

    try {
        savedLanguage =
            localStorage.getItem("portfolioLanguage") || "fr";
    } catch (error) {
        console.warn("LocalStorage indisponible");
    }

    // Appliquer la langue
    changeLanguage(savedLanguage);

    // Écouter le changement du sélecteur
    if (languageSelect) {
        languageSelect.addEventListener("change", event => {
            changeLanguage(event.target.value);
        });
    }

    // Écouter les boutons de langue
    document.querySelectorAll("[data-language]").forEach(button => {
        button.addEventListener("click", () => {
            changeLanguage(button.dataset.language);
        });
    });

});