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
      guardar(hechos);
    });
  });
  function pintar() {
    var total = 0, sig = null;
    for (var s = 1; s <= 12; s++) {
      var n = 0;
      for (var d = 1; d <= 6; d++) { if (hechos[s + '-' + d]) n++; else if (!sig) sig = [s, d]; }
      total += n;
      var m = document.querySelector('[data-cuenta="' + s + '"]');
      if (m) { m.textContent = n + '/6'; m.classList.toggle('lleno', n === 6); }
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
