(function () {
  /* ---- Citations: number by position in the Sources list; open the list on click ---- */
  var items = document.querySelectorAll('#refs > li');
  var num = {};
  items.forEach(function (li, i) { num[li.id] = i + 1; });
  document.querySelectorAll('a.c').forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var n = num[id];
    a.dataset.n = n || '?';
    if (n) a.title = items[n - 1].textContent.trim().slice(0, 160);
    else console.warn('Missing reference:', id);
  });
  var sources = document.getElementById('sources');
  function openFor(hash) {
    if (hash && hash.indexOf('#r-') === 0 && sources) {
      sources.open = true;
      var el = document.querySelector(hash);
      if (el) setTimeout(function () { el.scrollIntoView({ block: 'center' }); }, 0);
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#r-"]');
    if (a) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); openFor(a.getAttribute('href')); }
  });
  openFor(location.hash);

  /* ---- Tabs ---- */
  var tabs = document.querySelectorAll('.tabs [role=tab]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on);
        document.getElementById(x.dataset.tab).hidden = !on;
      });
    });
  });

  /* ---- Talk slides: show a "Slides" button when the file exists in /slides ---- */
  document.querySelectorAll('.talk[data-slides]').forEach(function (talk) {
    var url = talk.dataset.slides;
    fetch(url, { method: 'HEAD' }).then(function (r) {
      if (!r.ok) return;
      var a = document.createElement('a');
      a.href = url; a.textContent = '▤ Slides'; a.target = '_blank'; a.rel = 'noopener';
      talk.querySelector('.acts').appendChild(a);
    }).catch(function () {});
  });

  /* ---- Contact form ---- */
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('button[type=submit]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (d.get('_gotcha')) return;
    var subject = '[' + d.get('topic') + '] from ' + d.get('name');
    var body = d.get('message') + '\n\n— ' + d.get('name') +
      (d.get('organization') ? ', ' + d.get('organization') : '') + '\n' + d.get('email');

    if (typeof CONTACT_ENDPOINT !== 'undefined' && CONTACT_ENDPOINT) {
      btn.disabled = true; status.className = 'form-status'; status.textContent = 'Sending…';
      d.append('_subject', subject);
      fetch(CONTACT_ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset(); status.className = 'form-status ok'; status.textContent = 'Thanks! I’ll get back to you soon.';
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = 'Could not send. Please reach me on LinkedIn instead.';
        })
        .finally(function () { btn.disabled = false; });
    } else if (typeof CONTACT_EMAIL !== 'undefined' && CONTACT_EMAIL) {
      location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    } else {
      status.className = 'form-status err';
      status.innerHTML = 'The form is not connected yet. Please message me on <a href="https://www.linkedin.com/in/abhishekmalvankar9/">LinkedIn</a>.';
    }
  });
})();
