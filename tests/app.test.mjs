import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../site/app.js', import.meta.url), 'utf8');
const context = { globalThis: {}, console };
context.globalThis = context;
vm.runInNewContext(code, context);

const {
  SCENARIOS,
  getScenarioById,
  matchScenario,
  buildAssistantReply,
  getDemoSummary,
} = context.SberAuraDemo;

test('demo includes the core pitch scenarios', () => {
  const ids = Array.from(SCENARIOS, (scenario) => scenario.id);

  assert.deepEqual(ids, [
    'today',
    'health',
    'groceries',
    'finance',
    'car',
    'subscriptions',
    'grandmother',
    'privacy',
  ]);
});

test('scenario ids are unique', () => {
  const ids = Array.from(SCENARIOS, (scenario) => scenario.id);
  const uniqueIds = new Set(ids);

  assert.equal(uniqueIds.size, ids.length);
});

test('today prompt returns the daily family briefing', () => {
  const scenario = matchScenario('Аура, что сегодня важного?');

  assert.equal(scenario.id, 'today');
  assert.match(scenario.answer, /Алёны/);
  assert.match(scenario.answer, /ТО/);
  assert.match(scenario.answer, /продукт/);
});

test('health prompt returns DMS consultation scenario', () => {
  const scenario = matchScenario('Запиши Алёну на консультацию по ДМС');

  assert.equal(scenario.id, 'health');
  assert.match(scenario.answer, /ДМС/);
  assert.match(scenario.answer, /онлайн-консультац/);
});

test('unknown prompt falls back to the daily briefing', () => {
  const scenario = matchScenario('Расскажи что-нибудь неожиданное');

  assert.equal(scenario.id, 'today');
});

test('assistant reply includes text and UI cards for a chosen scenario', () => {
  const scenario = getScenarioById('groceries');
  const reply = buildAssistantReply(scenario);

  assert.equal(reply.role, 'assistant');
  assert.equal(reply.scenarioId, 'groceries');
  assert.match(reply.text, /корзин/);
  assert.ok(reply.cards.length >= 3);
});

test('demo summary exposes metrics for the hero strip', () => {
  const summary = getDemoSummary();

  assert.equal(summary.familyName, 'Сберовы');
  assert.equal(summary.profiles, 4);
  assert.equal(summary.connectedServices >= 8, true);
  assert.equal(summary.localMemory, 'local-first');
});
