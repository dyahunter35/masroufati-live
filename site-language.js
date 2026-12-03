const root = document.documentElement;
const languageButton = document.querySelector('[data-language-toggle]');
const titles = { ar: document.title, en: root.dataset.englishTitle };
const storageKey = 'masroufati-site-language';

function applyLanguage(language) {
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = titles[language];

  for (const element of document.querySelectorAll('[data-locale]')) {
    element.hidden = element.dataset.locale !== language;
  }

  const nextLanguage = language === 'ar' ? 'en' : 'ar';
  languageButton.lang = nextLanguage;
  languageButton.textContent = nextLanguage === 'en' ? 'English' : 'العربية';
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem(storageKey);
} catch {
  // Switching remains available when storage is disabled.
}

applyLanguage(savedLanguage === 'en' ? 'en' : 'ar');
languageButton.hidden = false;
languageButton.addEventListener('click', () => {
  const language = root.lang === 'ar' ? 'en' : 'ar';
  applyLanguage(language);
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // The selected language is still used on this page.
  }
});
