// Mensajes que devuelve cada función (pedir perdón)
var mensajesFunciones = {
  pedirPerdon: 'Lo siento. De verdad. No quise lastimarte ni hacerte daño. Sé que las palabras a veces no alcanzan, pero necesito que sepas que me duele haber perdido lo que teníamos. Eres alguien que quiero en mi vida y lamento cada cosa que te hizo sufrir.',
  reconocerErrores: 'Reconozco que fallé. Cometí errores y no siempre actué como debía. No quiero repetir los mismos errores: he pensado en lo que pasó y en lo que tú necesitabas de mí. Aprendí de esto, aunque el precio haya sido muy alto.',
  prometerCambio: 'Prometo hacer todo lo que pueda por ser mejor, por nosotros y por mí. No solo lo digo: quiero demostrarlo con hechos. Eres importante para mí y quiero que veas que puedo ser la persona que te mereces. Dame la oportunidad de mostrarte que sí puedo cambiar.',
  lucharPorNosotros: 'No me voy a rendir con nosotros. Creo en lo que teníamos y en lo que podemos volver a tener. Voy a luchar por esto, por ti y por nosotros, porque eres la persona con la que quiero estar. Merecemos otra oportunidad.'
};

document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.getElementById('overlayCorazon');
  var canvas = document.getElementById('fuegosCanvas');
  var corazon = document.getElementById('corazonFormando');
  var cerrarBtn = document.getElementById('cerrarCorazon');
  var overlayContent = document.getElementById('overlayContent');
  var mensajeTexto = document.getElementById('mensajeTexto');
  var mensajeCursor = document.getElementById('mensajeCursor');
  var animacionFuegos = null;
  var carouselInterval = null;
  var slideActual = 0;
  var fotos = corazon ? corazon.querySelectorAll('.corazon-foto') : [];
  var totalFotos = fotos.length;

  var mensajeLargo = 'Te amo más de lo que las palabras pueden decir. Te extraño cada segundo que paso sin ti. No quiero estar sin ti: eres mi persona, mi hogar. Por favor, déjame demostrarte que podemos estar juntos de nuevo. Te necesito en mi vida.';

  function iniciarFuegos() {
    var ctx = canvas.getContext('2d');
    var particulas = [];
    var colores = ['#e07a7a', '#ff9e80', '#ffd93d', '#c678dd', '#7eb8da'];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function crearParticula(x, y) {
      var ang = Math.random() * Math.PI * 2;
      var vel = 2 + Math.random() * 4;
      var color = colores[Math.floor(Math.random() * colores.length)];
      for (var i = 0; i < 40; i++) {
        var a = ang + (i / 40) * Math.PI * 2;
        particulas.push({
          x: x, y: y,
          vx: Math.cos(a) * vel * (0.5 + Math.random()),
          vy: Math.sin(a) * vel * (0.5 + Math.random()),
          color: color,
          vida: 1,
          radio: 2 + Math.random() * 2
        });
      }
    }

    function animar() {
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (var i = particulas.length - 1; i >= 0; i--) {
        var p = particulas[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.vida -= 0.012;
        if (p.vida <= 0) { particulas.splice(i, 1); continue; }
        ctx.globalAlpha = p.vida;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (Math.random() < 0.06) {
        crearParticula(Math.random() * canvas.width, canvas.height * 0.4 + Math.random() * 200);
      }
      animacionFuegos = requestAnimationFrame(animar);
    }
    animar();
  }

  function detenerFuegos() {
    if (animacionFuegos) {
      cancelAnimationFrame(animacionFuegos);
      animacionFuegos = null;
    }
  }

  function mostrarSlide(index) {
    slideActual = (index + totalFotos) % totalFotos;
    for (var i = 0; i < totalFotos; i++) {
      fotos[i].classList.toggle('activa', i === slideActual);
    }
  }

  function iniciarCarousel() {
    if (carouselInterval) clearInterval(carouselInterval);
    if (totalFotos > 1) {
      carouselInterval = setInterval(function () {
        mostrarSlide(slideActual + 1);
      }, 4000);
    }
  }

  function typewriter(texto, el, cursorEl, velocidad, callback) {
    var i = 0;
    if (cursorEl) cursorEl.classList.remove('oculto');
    el.textContent = '';
    function escribir() {
      if (i < texto.length) {
        el.textContent += texto.charAt(i);
        i++;
        setTimeout(escribir, velocidad);
      } else {
        if (cursorEl) cursorEl.classList.add('oculto');
        if (callback) callback();
      }
    }
    escribir();
  }

  function abrirCorazon() {
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('activo');
    if (overlayContent) overlayContent.classList.remove('foto-sube');
    if (mensajeTexto) mensajeTexto.textContent = '';
    if (mensajeCursor) { mensajeCursor.classList.remove('oculto'); }
    corazon.classList.remove('animar');
    void corazon.offsetWidth;
    corazon.classList.add('animar');
    iniciarFuegos();
    slideActual = 0;
    mostrarSlide(0);
    iniciarCarousel();
    window.setTimeout(function () {
      if (overlayContent) overlayContent.classList.add('foto-sube');
      window.setTimeout(function () {
        if (mensajeTexto && mensajeCursor) {
          typewriter(mensajeLargo, mensajeTexto, mensajeCursor, 45);
        }
      }, 400);
    }, 2200);
  }

  function cerrarCorazon() {
    overlay.classList.remove('activo');
    overlay.setAttribute('aria-hidden', 'true');
    if (overlayContent) overlayContent.classList.remove('foto-sube');
    if (mensajeTexto) mensajeTexto.textContent = '';
    if (mensajeCursor) mensajeCursor.classList.remove('oculto');
    detenerFuegos();
    if (carouselInterval) {
      clearInterval(carouselInterval);
      carouselInterval = null;
    }
  }

  cerrarBtn.addEventListener('click', cerrarCorazon);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay || e.target.id === 'fuegosCanvas') cerrarCorazon();
  });

  document.querySelectorAll('.btn-ejecutar').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.funcion-card');
      var output = card.querySelector('.funcion-output');
      var id = card.getAttribute('data-funcion');

      if (id === 'mostrarCorazon') {
        btn.classList.add('ejecutando');
        output.innerHTML = '<span class="loading">Running mostrarCorazon()...</span>';
        window.setTimeout(function () {
          output.innerHTML = '<div class="result">♥</div>';
          btn.classList.remove('ejecutando');
          abrirCorazon();
        }, 600);
        return;
      }

      var mensaje = mensajesFunciones[id];
      if (!mensaje || output.querySelector('.result')) return;

      btn.classList.add('ejecutando');
      output.innerHTML = '<span class="loading">Running ' + id + '()...</span>';

      window.setTimeout(function () {
        output.innerHTML = '<div class="result">' + mensaje + '</div>';
        btn.classList.remove('ejecutando');
      }, 800);
    });
  });
});
