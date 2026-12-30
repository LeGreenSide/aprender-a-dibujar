(function () {
  var CLAVE = 'aprender-a-dibujar';
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } }
  function guardar(d) { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) {} }
  var hechos = leer();
  document.querySelectorAll('[data-dia]').forEach(function (c) {
    c.checked = !!hechos[c.dataset.dia];
    c.addEventListener('change', function () {
      hechos = leer();
      if (c.checked) hechos[c.dataset.dia] = 1; else delete hechos[c.dataset.dia];
      guardar(hechos); pintar();
      if (c.checked) fiesta(c);
    });
  });
  function fiesta(c) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r = c.closest('li').getBoundingClientRect(), col = ['#ffd23f', '#ff5a4e', '#12b5a5', '#4a35ff', '#ff86b3'];
    for (var i = 0; i < 22; i++) {
      var p = document.createElement('i'); p.className = 'papel';
      p.style.cssText = 'left:' + (r.left + 40) + 'px;top:' + (r.top + 30) + 'px;background:' + col[i % 5];
      document.body.appendChild(p);
      var a = Math.random() * 6.28, d = 60 + Math.random() * 130;
      p.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d + 60) + 'px) rotate(' + a * 200 + 'deg)', opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = (function (x) { return function () { x.remove(); }; })(p);
    }
  }
  function pintar() {
    var total = 0, sig = null;
    for (var s = 1; s <= 12; s++) {
      var n = 0;
      for (var d = 1; d <= 6; d++) { if (hechos[s + '-' + d]) n++; else if (!sig) sig = [s, d]; }
      total += n;
      var m = document.querySelector('[data-cuenta="' + s + '"]');
      if (m) { m.textContent = n + '/6'; m.classList.toggle('lleno', n === 6); }
    }
    var partes = ['el lápiz', 'la plataforma', 'la cara', 'el pelo y los ojos', 'la camiseta', 'la chaqueta', 'las piernas', 'las sombras', 'las manos', 'la bufanda', 'el paisaje', 'los destellos'];
    var completas = [];
    for (var w = 1; w <= 12; w++) { var q = 0; for (var e = 1; e <= 6; e++) if (hechos[w + '-' + e]) q++; completas[w] = q === 6; }
    document.querySelectorAll('.avance [data-c]').forEach(function (g) { g.classList.toggle('no', !completas[g.dataset.c]); });
    var lista = document.querySelector('.dias'), aviso = document.getElementById('hecho');
    if (aviso) aviso.hidden = !completas[lista.dataset.semana];
    if (document.getElementById('barra')) {
      document.getElementById('barra').style.width = (total / 72 * 100) + '%';
      document.getElementById('total').textContent = total + ' de 72 días';
      var f = completas.indexOf(false);
      document.getElementById('parte').textContent = f < 0 ? '¡Personaje completo! Ahora termina el tuyo en papel.' : 'Completa la semana ' + f + (f === 1 ? ' y podrás ver ' : ' para ver ') + partes[f - 1] + ' a todo color.';
    }
    var b = document.getElementById('seguir'), r = document.getElementById('resumen');
    if (!b) return;
    if (!sig) { b.textContent = 'Ver la semana final'; b.href = 'semana-12.html'; r.textContent = 'Completaste los 72 días.'; return; }
    b.href = 'semana-' + ('0' + sig[0]).slice(-2) + '.html#d' + sig[1];
    b.textContent = total ? 'Seguir: semana ' + sig[0] + ', día ' + sig[1] : 'Empezar el día 1';
    r.textContent = total ? 'Llevas ' + total + ' de 72 días.' : 'Una hora al día, seis días por semana.';
  }
  pintar();
  window.addEventListener('pageshow', function () { hechos = leer(); pintar(); });
  var x = document.getElementById('borrar'), armado = false;
  if (x) x.addEventListener('click', function () {
    if (!armado) { armado = true; x.textContent = 'Pulsa otra vez para borrar todo'; return; }
    armado = false; hechos = {}; guardar(hechos); x.textContent = 'Borrar mis marcas'; pintar();
  });
})();
