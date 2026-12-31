// Runs once, when the Find page is in the document.
function startFinder() {
  const $ = id => document.getElementById(id);
  const { t, word, date } = UI;
  const input = $('nic'), hint = $('hint'), split = $('split'), steps = $('steps'), facts = $('facts');
  const SYMBOLS = {
    female: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0 0v7m-3.2-3.4h6.4',
    male: 'M10 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm4.3-10.3L20.5 3.5m-5 0h5v5'
  };
  let shown = '';

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  // "Today" in Sri Lanka, wherever the visitor is.
  function today() {
    const [year, month, day] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
    return { year, month: month - 1, day };
  }

  function row(name, value, note) {
    const d = el('div'), dd = el('dd');
    if (value) dd.append(el('span', '', value));
    if (note) dd.append(el('small', '', note));
    d.append(el('dt', '', name), dd);
    return d;
  }

  function sexRow(sex) {
    const d = row(t('sex'), t(sex)), ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
    d.className = `sex ${sex}`;
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', SYMBOLS[sex]);
    svg.append(path);
    d.append(svg);
    return d;
  }

  function ageText({ years, months, days }) {
    const out = [[years, 'year'], [months, 'month'], [days, 'day']].filter(([n]) => n).map(([n, unit]) => t(unit + (n === 1 ? '1' : 'N'), { n }));
    return out.length ? out.join(', ') : t('bornToday');
  }

  function untilText({ inDays, months, days }) {
    if (inDays < 2) return t(inDays ? 'tomorrow' : 'today');
    const m = t(months === 1 ? 'month1' : 'monthN', { n: months }), d = t(days === 1 ? 'day1' : 'dayN', { n: days });
    return t(!months ? 'inDays' : !days ? 'inMonths' : 'inMonthsDays', { months, days, m, d });
  }

  function show(r) {
    const p = r.parts, old = r.format === 'old', sex = r.female ? 'female' : 'male', n = r.dayNumber;
    breakdown([
      ['year', p.year, t('p_year'), t(old ? 's_yearOld' : 's_yearNew', { y: r.birth.year })],
      ['day', p.code, t('p_day', { n, sex: t(sex).toLowerCase() }), t(`s_${sex}`, { code: p.code, n, date: date(r.birth, false) })],
      ['serial', p.serial, t('p_serial'), t('s_serial')],
      ['check', p.check, t('p_check'), t('s_check')],
      ['letter', p.letter, t(!p.letter ? 'p_letter' : p.letter === 'X' ? 'p_nonvoter' : 'p_voter'), t(!p.letter ? 's_none' : p.letter === 'X' ? 's_x' : 's_v')]
    ], r.number);

    $('weekday').textContent = t('bornOn', { w: word(r.weekday) });
    $('date').textContent = date(r.birth);

    const { inDays, turning } = r.next;
    facts.replaceChildren(
      sexRow(sex),
      row(t('age'), ageText(r.age)),
      row(t('next'), untilText(r.next), t(inDays ? 'turning' : 'turnsToday', { n: turning })),
      row(t('card'), t(old ? 'cardOld' : 'cardNew'), t(old ? 'before2016' : 'since2016')),
      old ? row(t('asNew'), r.newNumber)
        : row(t('asOld'), r.oldNumber ? t('vOrX', { n: r.oldNumber }) : t('none'), r.oldNumber ? '' : t('onlyNew'))
    );
  }

  // The number in coloured parts, and what each part means in the same colours.
  // There are always five rows, so the box keeps its size.
  function breakdown(parts, number) {
    split.replaceChildren(...parts.filter(([, digits]) => digits).map(([cls, digits, meaning]) => {
      const e = el('div', `part ${cls}`);
      e.append(el('span', 'digits', digits), el('span', 'meaning', meaning));
      return e;
    }));
    split.classList.toggle('fresh', !!number && number !== shown);
    shown = number;
    steps.replaceChildren(...parts.map(([cls, digits, meaning, text]) => {
      const d = row(number ? digits : '', text);
      d.className = cls;
      // Phones have no room for the names under the digits, so they show this one.
      d.lastChild.prepend(el('b', 'name', meaning));
      return d;
    }));
  }

  // Before a number is entered, both boxes show what will be filled in.
  function showEmpty() {
    breakdown([
      ['year', '\u2022\u2022', t('p_year'), t('s_yearEmpty')],
      ['day', '\u2022\u2022\u2022', t('p_dayEmpty'), t('s_dayEmpty')],
      ['serial', '\u2022\u2022\u2022', t('p_serial'), t('s_serial')],
      ['check', '\u2022', t('p_check'), t('s_check')],
      ['letter', '\u2022', t('p_letter'), t('s_letterEmpty')]
    ], '');
    $('weekday').textContent = t('birthday');
    $('date').textContent = t('waiting');
    facts.replaceChildren(...['sex', 'age', 'next', 'card', 'other'].map(key => row(t(key), '')));
  }

  function say(text, error) {
    hint.textContent = text;
    hint.className = error ? 'hint error' : 'hint';
  }

  function update() {
    const r = NIC.read(input.value, today());
    const ok = r.status === 'ok', error = r.status === 'error';
    $('clear').hidden = !input.value;
    input.setAttribute('aria-invalid', error);
    document.body.classList.toggle('filled', ok);
    if (ok) show(r); else showEmpty();
    say(ok ? t(r.format === 'old' ? 'okOld' : 'okNew', { date: date(r.birth), sex: t(r.female ? 'female' : 'male').toLowerCase() })
      : r.message ? UI.problem(r) : t('start'), error);
  }

  async function paste() {
    let text;
    try { text = await navigator.clipboard.readText(); } catch { input.focus(); return say(t('pasteFail'), true); }
    if (!text.trim()) return say(t('pasteEmpty'), true);
    input.value = text.trim().slice(0, input.maxLength);
    update();
  }

  input.addEventListener('input', update);
  $('form').addEventListener('submit', e => { e.preventDefault(); update(); if (document.body.classList.contains('filled')) input.blur(); });
  $('clear').addEventListener('click', () => { input.value = ''; update(); input.focus(); });
  $('paste').addEventListener('click', paste);
  document.querySelectorAll('[data-nic]').forEach(b => b.addEventListener('click', () => { input.value = b.dataset.nic; update(); }));
  document.addEventListener('language', update);
  update();
}
if (document.getElementById('form')) startFinder();
