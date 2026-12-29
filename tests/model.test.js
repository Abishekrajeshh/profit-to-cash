// Run with: node --test tests/
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const src = html.slice(html.indexOf('const N = 12;'), html.indexOf('let state ='));
const {run, SAMPLE, copy} = new Function(src + 'return {run, SAMPLE, copy};')();
const near = (a, b, t = .01) => assert.ok(Math.abs(a - b) <= t, `${a} is not ${b}`);
const make = o => Object.assign(copy(SAMPLE), o);

test('start + profit - unpaid bills - equipment - loan = end', () => {
  for (const o of [{}, {growth: 8}, {growth: -5}, {days: -90}, {days: 100}, {unpaid: 100}, {revenue: 0}, {equipMonth: 12}]) {
    const s = make(o), r = run(s); near(s.cash + r.profit - r.owedRise - r.equip - r.loan, r.end);
  }
});
test('no growth: profit and operating cash match', () => { const r = run(make({growth: 0, equip: 0, loan: 0})); near(r.owedRise, 0); near(r.end - SAMPLE.cash, r.profit); });
test('paid on the day: nothing is owed by year end', () => near(run(make({days: -90})).out[11].owed, 0));
test('with no growth, 5 days sooner frees 5 days of billing', () => { const o = {growth: 0}; near(run(make({...o, days: -5})).end - run(make(o)).end, 1000000 * .98 / 30 * 5); });
test('every dollar billed is collected or still owed', () => { for (const days of [0, -17, 45]) { const r = run(make({days})); const t = f => r.out.reduce((a, x) => a + f(x), 0); near(t(x => x.net) - t(x => x.got), r.owedRise); assert.ok(r.out.every(x => x.owed > -.01)); } });
test('getting paid sooner never changes profit', () => near(run(make({days: -10})).profit, run(make({})).profit));
test('agrees with a separate day-by-day simulation', () => {
  for (const shift of [0, -10, 12]) {
    const s = make({days: shift}), ends = [], inn = Array(2000).fill(0); let cash = s.cash;
    for (let d = -900; d < 360; d++) { const m = Math.floor(d / 30) + 1, bill = s.revenue * 1.03 ** Math.max(0, m) / 30 * .98;
      for (const p of s.payers) inn[d + 900 + p.days + (m >= 1 ? shift : 0)] += bill * p.share / 100; }
    for (let d = 0; d < 360; d++) { const m = Math.floor(d / 30) + 1; cash += inn[d + 900] - (s.revenue * 1.03 ** m * .8 + s.fixed) / 30;
      if (d % 30 === 29) { cash -= s.loan + (m === s.equipMonth ? s.equip : 0); ends.push(cash); } }
    run(s).out.forEach((x, i) => near(x.cash, ends[i], 1));
  }
});
