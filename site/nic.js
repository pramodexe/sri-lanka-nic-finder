// Reads Sri Lankan NIC numbers. No DOM here, so node can test it.
(function (root) {
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  // NIC day numbers give February 29 days in every year, leap or not.
  const LENGTHS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const clean = s => String(s).toUpperCase().replace(/[^0-9A-Z]/g, '');
  // Each problem has an English message, plus a key and values for other languages.
  const fail = (key, message, values = {}) => ({ status: 'error', key, values, message });
  const wait = (key, message, values = {}) => ({ status: 'incomplete', key, values, message });

  function age(b, t) {
    let years = t.year - b.year, months = t.month - b.month, days = t.day - b.day;
    if (days < 0) {
      months--;
      days = Math.max(0, new Date(Date.UTC(t.year, t.month, 0)).getUTCDate() - b.day) + t.day;
    }
    if (months < 0) { months += 12; years--; }
    return { years, months, days };
  }

  function nextBirthday(b, t) {
    const now = Date.UTC(t.year, t.month, t.day);
    let at = Date.UTC(t.year, b.month, b.day);
    if (at < now) at = Date.UTC(t.year + 1, b.month, b.day);
    const d = new Date(at), next = { year: d.getUTCFullYear(), month: d.getUTCMonth(), day: d.getUTCDate() };
    const { months, days } = age(t, next);
    return { inDays: Math.round((at - now) / 864e5), months, days, turning: next.year - b.year };
  }

  // today: { year, month (0-11), day }
  function read(input, today) {
    const n = clean(input);
    if (!n) return { status: 'empty' };
    if (/^\d*[A-Z]/.test(n) && !/^\d{9}[VX]$/.test(n)) {
      if (/^\d{9}[VX]./.test(n)) return fail('e_after', 'An old NIC ends at the V or X. Remove what comes after it.');
      if (/^\d+[VX]$/.test(n)) return fail('e_oldCount', `An old NIC has 9 digits before the ${n.slice(-1)}. This one has ${n.length - 1}.`, { l: n.slice(-1), n: n.length - 1 });
      return fail('e_chars', 'Use digits only, with a V or X at the end if it is an old NIC.');
    }
    if (n.length > 12) return fail('e_long', `A new NIC has 12 digits. This one has ${n.length}.`, { n: n.length });

    const old = /^\d{9}[VX]?$/.test(n);
    if (!old && n.length < 12) return n.length < 9
      ? wait('w_short', `${n.length} ${n.length === 1 ? 'digit' : 'digits'} so far. An old NIC has 9 digits and a letter, a new one has 12 digits.`, { n: n.length })
      : wait('w_new', `${n.length} digits so far. A new NIC has 12.`, { n: n.length });
    if (old && n.length === 9 && /^(19|20)/.test(n)) return wait('w_nine', '9 digits so far. Add the V or X for an old NIC, or keep typing for a new one.');

    const p = old
      ? { year: n.slice(0, 2), code: n.slice(2, 5), serial: n.slice(5, 8), check: n[8], letter: n[9] || '' }
      : { year: n.slice(0, 4), code: n.slice(4, 7), serial: n.slice(7, 11), check: n[11], letter: '' };
    const year = old ? 1900 + +p.year : +p.year;
    const code = +p.code;
    const female = code > 500;
    const dayNumber = female ? code - 500 : code;

    if (year < 1880 || year > today.year) return fail('e_year', `The birth year reads as ${p.year}, which is not possible. Check the first 4 digits.`, { y: p.year });
    if (dayNumber < 1 || dayNumber > 366) return fail('e_day', `The day code ${p.code} is not valid. It must be 001 to 366 for a man, or 501 to 866 for a woman.`, { code: p.code });
    if (dayNumber === 60 && !isLeap(year)) return fail('e_leap', `The day code ${p.code} means 29 February, but ${year} was not a leap year. Check the digits.`, { code: p.code, y: year });

    let month = 0, day = dayNumber;
    while (day > LENGTHS[month]) day -= LENGTHS[month++];
    const birth = { year, month, day };
    if (Date.UTC(year, month, day) > Date.UTC(today.year, today.month, today.day)) return fail('e_future', `This reads as ${day} ${MONTHS[month]} ${year}, which is in the future. Check the digits.`, { birth });

    const digits = n.slice(0, 9);
    const newNumber = old ? `19${digits.slice(0, 5)}0${digits.slice(5)}` : n;
    const oldNumber = old ? n : (n.startsWith('19') && n[7] === '0' ? n.slice(2, 7) + n.slice(8) : null);

    return {
      status: 'ok', format: old ? 'old' : 'new', number: n, parts: p,
      birth, dayNumber, female,
      weekday: WEEKDAYS[new Date(Date.UTC(year, month, day)).getUTCDay()],
      dateText: `${day} ${MONTHS[month]} ${year}`,
      age: age(birth, today), next: nextBirthday(birth, today),
      oldNumber, newNumber
    };
  }

  const api = { read };
  if (typeof module !== 'undefined') module.exports = api; else root.NIC = api;
})(this);
