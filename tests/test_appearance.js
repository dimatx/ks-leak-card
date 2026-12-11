const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");

const summary = JSON.parse(readFileSync(join(__dirname, "..", "assets", "cards", "leak-status.json")));
const block = summary.child.children[1].children[1];

function render(config, states = {}, names = {}) {
  const vars = {
    config,
    state: (id) => states[id] ?? null,
    name: (id) => names[id] ?? null,
    len: (value) => value.length,
    filter: (values, predicate) => values.filter(predicate),
    find: (values, predicate) => values.find(predicate) ?? {},
    contains: (values, value) => values.includes(value),
    map: (values, fn) => values.map(fn),
    join: (values, separator) => values.join(separator),
    num: (value) => value == null || value === "" || !Number.isFinite(Number(value)) ? null : Number(value),
    str: String,
  };
  const evaluate = (expression) => Function(...Object.keys(vars), `return (${expression.slice(1)});`)(
    ...Object.values(vars)
  );
  for (const [key, expression] of Object.entries(summary.let)) vars[key] = evaluate(expression);
  return { items: evaluate(block.items), text: evaluate(block.text) };
}

test("fit-aware list prioritizes leaks, then describes each warning", () => {
  const config = {
    grid_options: { columns: 12, rows: 2 },
    sensors: [
      { name: "Laundry", entity: "laundry", battery: "battery" },
      { name: "Kitchen", entity: "kitchen" },
      { name: "Patio", entity: "patio" },
    ],
  };
  const result = render(config, { laundry: "off", battery: "10", kitchen: "on", patio: "unavailable" });
  assert.deepEqual(result.items, ["Kitchen leak", "Laundry low battery", "Patio unavailable"]);
  assert.equal(result.text, result.items.join(", "));
});

test("paired sensors retain entity names and missing battery warnings", () => {
  const config = {
    grid_options: { columns: 12, rows: 2 },
    sensors: [{ entity: "bath", battery: "battery" }, { entity: "hall" }],
  };
  const result = render(config, { bath: "off", battery: "unavailable", hall: "on" }, { bath: "Bath", hall: "Hall" });
  assert.deepEqual(result.items, ["Hall leak", "Bath battery unknown"]);
  assert.equal(result.text, "Hall leak, Bath battery unknown");
});

test("compact, healthy and invalid setups retain their existing messages", () => {
  const sensors = [{ name: "Kitchen", entity: "kitchen" }];
  assert.deepEqual(render({ grid_options: { columns: 6, rows: 1 }, sensors }, { kitchen: "on" }),
    { items: [], text: "Leak detected" });
  assert.deepEqual(render({ grid_options: { columns: 12, rows: 2 }, sensors }, { kitchen: "off" }),
    { items: [], text: "No leaks" });
  assert.deepEqual(render({ grid_options: { columns: 12, rows: 2 }, sensors: [sensors[0], sensors[0]] }, { kitchen: "off" }),
    { items: [], text: "Check duplicate sensors" });
});

test("warnings distinguish sensor and battery failure reasons", () => {
  const config = {
    grid_options: { columns: 12, rows: 2 },
    sensors: [
      { name: "Missing" },
      { name: "Unknown", entity: "unknown" },
      { name: "Battery", entity: "dry", battery: "battery" },
    ],
  };
  assert.deepEqual(render(config, { unknown: "unknown", dry: "off", battery: "101" }).items,
    ["Missing not configured", "Unknown unknown", "Battery battery unknown"]);
  config.battery_threshold = 101;
  assert.deepEqual(render(config, { unknown: "off", dry: "off", battery: "12" }).items,
    ["Missing not configured", "Battery battery threshold invalid"]);
});

test("configuration errors remain visible, unless a leak takes priority", () => {
  const config = {
    grid_options: { columns: 12, rows: 2 },
    sensors: [{ name: "Bath", entity: "bath" }, { name: "Bath", entity: "bath" }],
  };
  assert.deepEqual(render(config, { bath: "off" }), { items: [], text: "Check duplicate sensors" });
  assert.deepEqual(render(config, { bath: "on" }).items, ["Bath leak", "Bath leak"]);
  config.sensors = Array.from({ length: 17 }, (_, i) => ({ entity: `sensor${i}` }));
  assert.deepEqual(render(config), { items: [], text: "Select up to 16 sensors" });
});

test("oversized imported lists retain the prior count rather than losing names silently", () => {
  const sensors = Array.from({ length: 51 }, (_, i) => ({ name: `Sensor ${i}`, entity: `sensor${i}` }));
  const states = Object.fromEntries(sensors.map((s) => [s.entity, "on"]));
  assert.deepEqual(render({ grid_options: { columns: 12, rows: 2 }, sensors }, states),
    { items: [], text: "Sensor 0 leak and 50 others" });
});

test("obsolete separate settings do not appear as a healthy paired card", () => {
  const config = {
    grid_options: { columns: 12, rows: 2 },
    entities: [{ entity: "bath" }],
    batteries: [{ entity: "bath", battery: "battery" }],
  };
  assert.deepEqual(render(config, { bath: "off", battery: "100" }),
    { items: [], text: "Select leak sensors" });
});
