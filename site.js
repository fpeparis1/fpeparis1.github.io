{
  // Menu mobile
  const h = document.querySelector('header');
  const b = document.querySelector('.menu');
  if (h && b) {
    b.addEventListener('click', () => {
      const open = h.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
      b.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
  }

  // Lecteur du guide : s'affiche sur le site en ligne (pas dans un aperçu intégré)
  const v = document.getElementById('viewer');
  let top = false;
  try { top = window.top === window.self; } catch (e) { top = false; }
  if (v && top) {
    const f = document.createElement('iframe');
    f.src = v.dataset.src;
    f.title = "Guide de l'étudiant·e du FPE";
    f.loading = 'lazy';
    f.allow = 'autoplay';
    v.replaceChildren(f);
    v.classList.add('live');
  }
}
