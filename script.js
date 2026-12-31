const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
const navbar = $('.navbar'), menu = $('.mobile-menu'), boton = $('.hamburger');
let ultimo = 0;
addEventListener('scroll', () => {
  navbar.classList.toggle('hide', scrollY > ultimo && scrollY > 100 && !menu.classList.contains('active'));
  ultimo = scrollY;
  $('#progreso').style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
}, { passive: true });

boton.addEventListener('click', () => boton.setAttribute('aria-expanded', menu.classList.toggle('active')));
$$('.mobile-menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('active')));

// Precios según el tamaño del vehículo
$$('.tamanos button').forEach(b => b.addEventListener('click', () => {
  $('#servicios').dataset.size = b.dataset.n;
  $$('.tamanos button').forEach(o => o.setAttribute('aria-pressed', o === b));
}));

// Comparador antes / después
$('.visor input').addEventListener('input', e => $('.visor').style.setProperty('--p', e.target.value + '%'));

$$('.faq-question').forEach(q => q.addEventListener('click', () => {
  const item = q.parentElement;
  $$('.faq-item').forEach(i => i !== item && i.classList.remove('active'));
  item.classList.toggle('active');
}));

const cerrar = () => $$('.modal').forEach(m => m.style.display = 'none');
$$('.btn-read').forEach(b => b.addEventListener('click', () => document.getElementById(b.closest('.blog-card').dataset.modal).style.display = 'block'));
$$('.close').forEach(c => c.addEventListener('click', cerrar));
$$('.modal').forEach(m => m.addEventListener('click', e => e.target === m && cerrar()));
addEventListener('keydown', e => e.key === 'Escape' && cerrar());

if (!calma) {
  const ver = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('oculto'); ver.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => { el.classList.add('oculto'); ver.observe(el); });

  $$('.service-card, .blog-card').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--x', x * 100 + '%'); c.style.setProperty('--y', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * 6}deg) rotateX(${(.5 - y) * 6}deg)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  const auto = $('.hero-image img');
  $('.hero').addEventListener('pointermove', e => auto.style.transform = `translate(${(e.clientX / innerWidth - .5) * -24}px, ${(e.clientY / innerHeight - .5) * -12}px)`);
}
