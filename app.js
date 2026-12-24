// Botones de copiar en prompts y bloques de código
document.querySelectorAll('.prompt, pre:not(.esquema)').forEach(bloque => {
  const texto = bloque.innerText.trim();
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'copiar';
  const etiqueta = document.createElement('span');
  etiqueta.textContent = 'Copiar';
  boton.setAttribute('aria-live', 'polite');
  boton.appendChild(etiqueta);
  let temporizador;
  const mostrar = (mensaje, hecho) => {
    boton.classList.add('cambiando');
    setTimeout(() => {
      etiqueta.textContent = mensaje;
      boton.classList.toggle('hecho', hecho);
      boton.classList.remove('cambiando');
    }, 90);
  };
  boton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(texto);
      mostrar('Copiado', true);
    } catch {
      const rango = document.createRange();
      rango.selectNodeContents(bloque);
      getSelection().removeAllRanges();
      getSelection().addRange(rango);
      mostrar('Pulsa Ctrl+C', false);
    }
    clearTimeout(temporizador);
    temporizador = setTimeout(() => mostrar('Copiar', false), 1800);
  });
  bloque.appendChild(boton);
});

// Menú en pantallas pequeñas
const nav = document.querySelector('nav');
const menu = document.getElementById('menu');
const abrir = si => {
  nav.classList.toggle('abierto', si);
  menu.setAttribute('aria-expanded', si);
};
menu.addEventListener('click', () => abrir(!nav.classList.contains('abierto')));
nav.addEventListener('click', e => { if (e.target.closest('a')) abrir(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

// Resalta en el índice la sección visible
const enlaces = [...nav.querySelectorAll('a')];
const secciones = [...document.querySelectorAll('section')];
function marcar() {
  const actual = secciones.filter(s => s.getBoundingClientRect().top < innerHeight * 0.35).pop();
  enlaces.forEach(a => {
    const es = !!actual && a.hash === '#' + actual.id;
    a.classList.toggle('activo', es);
    es ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
    // mantiene visible en el índice la entrada activa
    if (es) {
      const arriba = a.offsetTop, abajo = arriba + a.offsetHeight;
      if (arriba < nav.scrollTop) nav.scrollTop = arriba - 8;
      else if (abajo > nav.scrollTop + nav.clientHeight) nav.scrollTop = abajo - nav.clientHeight + 8;
    }
  });
}
addEventListener('scroll', marcar, { passive: true });
marcar();
