function changeLanguage(language) {

    if (!translations[language]) {
        language = "fr";
    }

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[language][key] !== undefined) {
            element.textContent = translations[language][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (translations[language][key] !== undefined) {
            element.placeholder = translations[language][key];
        }
    });

    localStorage.setItem("portfolioLanguage", language);
}