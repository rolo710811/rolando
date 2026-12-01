(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const menu = document.getElementById('navigation');
  const menuButton = document.getElementById('menuToggle');
  menuButton?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));
  const languageButton = document.getElementById('languageToggle');
  let language = 'en';
  languageButton?.addEventListener('click', () => {
    language = language === 'en' ? 'es' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-es]').forEach(element => {
      element.innerHTML = element.dataset[language];
    });
    languageButton.textContent = language === 'en' ? 'ES' : 'EN';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Cambiar a español' : 'Switch to English');
  });
})();