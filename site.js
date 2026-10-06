(() => {
  const navigation = document.querySelector('.site-navigation');
  const compact = window.matchMedia('(max-width: 880px)');
  if (navigation) {
    const syncNavigation = () => { navigation.open = !compact.matches; };
    syncNavigation();
    compact.addEventListener('change', syncNavigation);
    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (compact.matches) navigation.open = false;
      });
    });
  }
  const links = [...document.querySelectorAll('.section-links a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  if (!links.length) return;
  let framePending = false;
  const updateCurrentSection = () => {
    framePending = false;
    let active = 0;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= Math.min(window.innerHeight * .2, 160)) active = index;
    });
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const scheduleUpdate = () => {
    if (!framePending) { framePending = true; window.requestAnimationFrame(updateCurrentSection); }
  };
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateCurrentSection();
})();
