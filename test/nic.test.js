const test = require('node:test'), assert = require('node:assert');
const { read } = require('../site/nic.js');
const T = { year: 2026, month: 11, day: 31 };
const date = n => read(n, T).dateText;

test('Wikipedia pair decodes the same in both formats', () => {
  const a = read('742022757V', T), b = read('197420202757', T);
  assert.equal(a.newNumber, '197420202757'); assert.equal(b.oldNumber, '742022757');
  assert.equal(a.dateText, '20 July 1974'); assert.equal(b.dateText, a.dateText);
});
test('every day of a common and a leap year round-trips', () => {
  for (const y of [1990, 2000]) for (let d = new Date(Date.UTC(y, 0, 1)); d.getUTCFullYear() === y; d.setUTCDate(d.getUTCDate() + 1)) {
    const code = Math.round((Date.UTC(2000, d.getUTCMonth(), d.getUTCDate()) - Date.UTC(2000, 0, 1)) / 864e5) + 1;
    for (const add of [0, 500]) {
      const r = read(`${y}${String(code + add).padStart(3, '0')}00000`, T);
      assert.deepEqual(r.birth, { year: y, month: d.getUTCMonth(), day: d.getUTCDate() });
      assert.equal(r.female, add === 500);
      assert.equal(r.weekday, d.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }));
    }
  }
});
test('leap day', () => {
  assert.equal(date('200006000000'), '29 February 2000');
  assert.equal(date('199006100000'), '1 March 1990');
  assert.match(read('199006000000', T).message, /not a leap year/);
});
test('bad input', () => {
  for (const n of ['199036700000', '199050000000', '199086700000', '199000000000', '203000100000', '1234567V', '90061000AV', '1990061000001', '906100000VX'])
    assert.equal(read(n, T).status, 'error', n);
  for (const n of ['9', '199006100', '19900610000']) assert.equal(read(n, T).status, 'incomplete', n);
  assert.equal(read(' ', T).status, 'empty');
  assert.equal(date('90 561 000 0 v'), '1 March 1990');
});
test('age, next birthday', () => {
  assert.deepEqual(read('199006100000', T).age, { years: 36, months: 9, days: 30 });
  assert.deepEqual(read('200036600000', T).next, { inDays: 0, months: 0, days: 0, turning: 26 });
  const next = (n, t) => { const { months, days, turning } = read(n, t).next; return [months, days, turning]; };
  assert.deepEqual(next('199006100000', T), [2, 1, 37]);
  assert.deepEqual(next('199006100000', { year: 2026, month: 0, day: 1 }), [2, 0, 36]);
  assert.deepEqual(next('199006100000', { year: 2026, month: 2, day: 2 }), [11, 27, 37]);
  assert.deepEqual(next('200006000000', { year: 2026, month: 1, day: 28 }), [0, 1, 26]);
  assert.equal(read('200036600000', T).age.years, 26);
  assert.equal(read('200212300000', T).oldNumber, null);
});
