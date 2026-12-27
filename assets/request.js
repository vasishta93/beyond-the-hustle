// Request form: one card at a time, with questions that fit the chosen event.
(() => {
  const events = {
    'pause-play': {
      date: '16 January', line: 'Pause & Play, New Delhi. ₹899 per person.', name: 'Pause & Play, 16 January 2027',
      title: 'A little about you', city: 'Where are you based?',
      consent: 'I understand this is a request, not a confirmed booking. Seema will message me with the next step.'
    },
    'by-the-ganga': {
      date: '20–21 February', line: 'By the Ganga, Rishikesh. From ₹12,000 per person.', name: 'By the Ganga, 20–21 February 2027',
      title: 'A little about your weekend', city: 'Where are you travelling from?',
      consent: 'I understand this is a request, not a confirmed booking. My spot is held only after the hosts select me and my payment is received.'
    }
  };
  const $ = id => document.getElementById(id);
  const form = $('request');
  const steps = [...form.querySelectorAll('.step')];
  const last = steps.length - 2;
  let at = 0;

  const choose = () => {
    const e = events[form.elements.event.value];
    if (!e) return;
    $('chosen-date').textContent = e.date;
    $('chosen-line').textContent = e.line;
    $('plans-title').textContent = e.title;
    $('city-label').textContent = e.city;
    $('consent-text').textContent = e.consent;
    const retreat = form.elements.event.value === 'by-the-ganga';
    form.querySelectorAll('.retreat-only').forEach(box => {
      box.hidden = !retreat;
      box.querySelectorAll('input').forEach(i => { i.disabled = !retreat; });
    });
  };

  const show = (to, focus = true) => {
    at = to;
    steps.forEach((s, i) => {
      s.classList.toggle('past', i < at);
      s.classList.toggle('now', i === at);
      s.inert = i !== at;
    });
    form.querySelector('.controls').hidden = at > last;
    $('back').style.visibility = at ? 'visible' : 'hidden';
    $('next').textContent = at === last ? 'Send my request' : 'Next';
    $('progress').textContent = `${at + 1} of ${last + 1}`;
    steps[at].scrollTop = 0;
    if (focus) steps[at].querySelector('h2').focus({ preventScroll: true });
  };

  const message = f => {
    if (f.validity.valueMissing) {
      return { event: 'Choose an experience to continue.', room: 'Choose a room to continue.', consent: 'Tick this to send your request.' }[f.name] || 'Please fill this in.';
    }
    return f.type === 'email' ? 'Enter an email address like name@example.com.' : f.title;
  };
  const clear = scope => {
    scope.querySelectorAll('.error').forEach(e => e.remove());
    scope.querySelectorAll('.bad').forEach(f => { f.classList.remove('bad'); f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); });
  };
  const check = step => {
    clear(step);
    const bad = [...step.querySelectorAll('input,textarea,select')].filter(f => {
      if (f.required && f.type !== 'radio') f.value = f.type === 'checkbox' ? f.value : f.value.trim();
      return !f.disabled && !f.checkValidity();
    });
    const seen = new Set();
    bad.forEach(f => {
      if (seen.has(f.name)) return;
      seen.add(f.name);
      const note = document.createElement('span');
      note.className = 'error';
      note.id = `${f.name}-error`;
      note.textContent = message(f);
      f.classList.add('bad');
      f.setAttribute('aria-invalid', 'true');
      f.setAttribute('aria-describedby', note.id);
      (f.type === 'radio' ? f.closest('.picks, [role=radiogroup]') : f.closest('label')).append(note);
    });
    if (bad[0]) bad[0].focus();
    return !bad.length;
  };

  const finish = (title, text, data) => {
    $('done-title').textContent = title;
    $('done-text').textContent = text;
    $('done-link').hidden = !data;
    if (data) {
      const lines = [`Hi Seema, I’d like to request a spot.`, `Experience: ${data.event}`, `Name: ${data.name}`, `Email: ${data.email}`, `What I do: ${data.work}`, `City: ${data.city}`];
      if (data.room) lines.push(`Room: ${data.room}`);
      if (data.diet) lines.push(`Dietary needs: ${data.diet}`);
      lines.push(`Hoping for: ${data.goal}`);
      if (data.project) lines.push(`Working on: ${data.project}`);
      $('done-link').href = `https://wa.me/918826134311?text=${encodeURIComponent(lines.join('\n'))}`;
    }
    show(last + 1);
  };

  const send = async () => {
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return;
    delete data.website;
    data.event = events[data.event].name;
    data.src = new URLSearchParams(location.search).get('src') || '';
    if (!form.dataset.endpoint) {
      finish('Your request hasn’t been sent yet', 'This form isn’t connected yet, so nothing was saved. You can send the same details to Seema on WhatsApp instead.', data);
      return;
    }
    $('next').disabled = true;
    $('next').textContent = 'Sending…';
    try {
      const reply = await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!reply.ok) throw new Error(reply.status);
      finish('We’ve got your request', 'Keep an eye on your email and WhatsApp for the next step. Your spot isn’t confirmed until you hear from us.');
    } catch {
      finish('Your request didn’t go through', 'Something went wrong on our side. You can send the same details to Seema on WhatsApp instead.', data);
    }
    $('next').disabled = false;
  };

  form.addEventListener('change', e => { if (e.target.name === 'event') { choose(); clear(steps[0]); } });
  form.addEventListener('input', e => {
    const note = $(`${e.target.name}-error`);
    if (note && e.target.checkValidity()) clear(note.parentElement);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!check(steps[at])) return;
    if (at < last) show(at + 1); else send();
  });
  $('back').addEventListener('click', () => show(at - 1));

  // Links from an event page arrive with that event already chosen.
  const wanted = location.hash.slice(1);
  if (events[wanted]) form.querySelector(`[value="${wanted}"]`).checked = true;
  choose();
  show(events[wanted] ? 1 : 0, false);
})();
