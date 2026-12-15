import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCard, sensor } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES } from "./helpers/plantbook.mjs";

// Light is judged on daylight averages from long-term statistics, never on the reading of the moment.

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const CONFIG = { name: "Fern", species: "pothos", illuminance: "sensor.l" };

const flush = () => new Promise((resolve) => setImmediate(resolve));
const html = (card) => card.shadowRoot.innerHTML;

/** One hourly point per hour for the last `days` days, with the mean decided by `mean(hoursAgo)`. */
function hourly(days, mean) {
  const now = Date.now();
  const points = [];
  for (let ago = 1; ago <= days * 24; ago += 1) {
    points.push({ start: now - ago * HOUR, end: now - (ago - 1) * HOUR, mean: mean(ago) });
  }
  return points;
}

function makeCard(live, reply) {
  const calls = [];
  const hass = {
    states: { ...PLANTBOOK_STATES, "sensor.l": sensor(live, "lx") },
    callWS(message) {
      calls.push(message);
      return reply(message);
    },
  };
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig(CONFIG);
  card.hass = hass;
  return { card, hass, calls };
}

const answer = (points) => () => Promise.resolve({ "sensor.l": points });

test("the verdict follows the weekly average, so a dark night reading is not a problem", async () => {
  const { card } = makeCard(0, answer(hourly(30, () => 3000)));
  await flush();
  assert.match(html(card), /All good\./);
  assert.doesNotMatch(html(card), /Give it more light/);
  assert.match(html(card), /aria-label="Light: 0 lx, ok, show history"/);
});

test("a bright reading of the moment does not hide a week that was too dark", async () => {
  const { card } = makeCard(40000, answer(hourly(30, () => 120)));
  await flush();
  assert.match(html(card), /Give it more light/);
  assert.match(html(card), /1 thing needs attention\./);
});

test("night hours are left out of the average", async () => {
  // Twelve hours of darkness, twelve of 2000 lx, every day: the average is 2000, not 1000.
  const { card } = makeCard(2000, answer(hourly(30, (ago) => (ago % 24 < 12 ? 0 : 2000))));
  await flush();
  assert.match(html(card), /1 day <bdi dir="ltr">2,000 lx/);
  assert.match(html(card), /1 week <bdi dir="ltr">2,000 lx/);
  assert.match(html(card), /1 month <bdi dir="ltr">2,000 lx/);
});

test("day, week and month are averaged separately and each carries its own status", async () => {
  // Last 24 h are dim, the rest of the month is bright.
  const { card } = makeCard(300, answer(hourly(30, (ago) => (ago <= 24 ? 200 : 4000))));
  await flush();
  const out = html(card);
  assert.match(out, /class="avg low"[^>]*>.*?1 day <bdi dir="ltr">200 lx/s);
  assert.match(out, /class="avg ok"[^>]*>.*?1 week <bdi dir="ltr">/s);
  assert.match(out, /class="avg ok"[^>]*>.*?1 month <bdi dir="ltr">/s);
  // The headline verdict is the weekly one, and the week is mostly bright.
  assert.match(out, /All good\./);
});

test("it asks Home Assistant for hourly mean statistics of the light sensor over 30 days", async () => {
  const { calls } = makeCard(100, answer(hourly(1, () => 800)));
  await flush();
  assert.equal(calls.length, 1);
  const [call] = calls;
  assert.equal(call.type, "recorder/statistics_during_period");
  assert.equal(JSON.stringify(call.statistic_ids), JSON.stringify(["sensor.l"]));
  assert.equal(call.period, "hour");
  assert.equal(JSON.stringify(call.types), JSON.stringify(["mean"]));
  const days = (Date.now() - Date.parse(call.start_time)) / DAY;
  assert.ok(days > 29.9 && days < 30.1, `start_time is about 30 days back, got ${days}`);
});

test("hass updates do not ask again within the refresh window", async () => {
  const { card, hass, calls } = makeCard(100, answer(hourly(2, () => 800)));
  await flush();
  card.hass = { ...hass, states: { ...hass.states, "sensor.l": sensor(150, "lx") } };
  card.hass = { ...hass, states: { ...hass.states, "sensor.other": sensor(1) } };
  await flush();
  assert.equal(calls.length, 1);
});

test("no statistics means no verdict and a reason, never a fallback to the reading of the moment", async () => {
  const { card } = makeCard(5000, answer([]));
  await flush();
  const out = html(card);
  assert.match(out, /no long-term statistics yet/);
  assert.match(out, /no data/);
  assert.doesNotMatch(out, /All good\./);
  assert.doesNotMatch(out, /Give it more light/);
});

test("a failing statistics call is handled the same way", async () => {
  const { card } = makeCard(5000, () => Promise.reject(new Error("recorder is off")));
  await flush();
  assert.match(html(card), /no long-term statistics yet/);
  assert.doesNotMatch(html(card), /undefined|NaN/);
});

test("a sensor that only ever read darkness shows dashes and no verdict", async () => {
  const { card } = makeCard(0, answer(hourly(30, () => 0)));
  await flush();
  const out = html(card);
  assert.match(out, /1 day <bdi dir="ltr">–<\/bdi>/);
  assert.match(out, /no data/);
  assert.doesNotMatch(out, /NaN|undefined|All good\./);
});

test("a card with no light sensor makes no statistics call", async () => {
  const calls = [];
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig({ name: "x", species: "pothos", moisture: "sensor.m" });
  card.hass = {
    states: { ...PLANTBOOK_STATES, "sensor.m": sensor(40, "%") },
    callWS(message) {
      calls.push(message);
      return Promise.resolve({});
    },
  };
  await flush();
  assert.equal(calls.length, 0);
});
