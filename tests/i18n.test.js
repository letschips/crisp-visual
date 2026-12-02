/* 界面语言跟随 Obsidian：中文（含繁体）显示中文，其他语言显示英文。 */
const assert = require('node:assert/strict');
const test = require('node:test');
const { loadPlugin } = require('./helpers.cjs');

const load = language => loadPlugin('module.exports.__logic = { FILTER_GROUPS };', { language });

const colorLabel = P => P.__logic.FILTER_GROUPS.find(g => g.key === 'color').label;

test('Obsidian 为英文时，界面文字显示英文', () => {
  assert.equal(colorLabel(load('en')), 'Color');
});

test('Obsidian 为简体或繁体中文时，保持中文', () => {
  for (const language of ['zh', 'zh-TW']) assert.equal(colorLabel(load(language)), '颜色');
});

test('其他语言（如日语）回落到英文，读不到语言时用中文', () => {
  assert.equal(colorLabel(load('ja')), 'Color');
  assert.equal(colorLabel(load(undefined)), '颜色');
});
