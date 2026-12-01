for (const selector of document.querySelectorAll('[data-selector]')) {
  const opciones = [...selector.querySelectorAll('[data-opcion]')];
  const paneles = [...selector.querySelectorAll('[data-panel]')];

  function activar(id) {
    for (const opcion of opciones) {
      if (opcion.hash === id) opcion.setAttribute('aria-current', 'true');
      else opcion.removeAttribute('aria-current');
    }
    for (const panel of paneles) panel.hidden = `#${panel.id}` !== id;
  }

  activar(opciones.find((opcion) => opcion.hash === location.hash)?.hash ?? opciones[0].hash);
  for (const opcion of opciones) {
    opcion.addEventListener('click', (evento) => {
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      activar(opcion.hash);
      history.replaceState(null, '', opcion.hash);
    });
  }
}

const menuMovil = document.querySelector('.nav-movil');
for (const enlace of menuMovil?.querySelectorAll('a') ?? []) {
  enlace.addEventListener('click', () => { menuMovil.open = false; });
}

if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add('titulo-visible');
      observador.unobserve(entrada.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: .2 });

  for (const titulo of document.querySelectorAll('.seccion h2, .cierre h2')) {
    observador.observe(titulo);
  }
}
