const header = document.querySelector('#header .header');
const menuToggle = header?.querySelector('.menu_toggle');
const headerNav = header?.querySelector('#header_nav');

if (menuToggle && headerNav) {
  const closeMenu = () => menuToggle.setAttribute('aria-expanded', 'false');

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  headerNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.matchMedia('(max-width: 490px)').addEventListener('change', closeMenu);
  header.classList.add('menu_ready');
}
