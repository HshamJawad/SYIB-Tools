/* IYB People and Productivity data store – isolated, namespaced local persistence (Phase 1 foundation).
   - One key only: siyb.iyb.peopleproductivity.v1 (never touches other modules' data or the language key).
   - Offline-first: localStorage; if unavailable the module keeps working in memory (status() reports it).
   - Non-destructive: unreadable stored data is copied to siyb.iyb.peopleproductivity.v1.unreadable before starting fresh.
   - Phase 2 stores learner input only (groups: activities, assessments) plus the schema header and the last visited section.
   - NOTHING is written until the learner makes an input: flush() writes only after set() (dirty flag); opening or browsing creates no record.
   - Phase 8: JSON backup/restore (validated: format, module id, schema version, whitelisted groups, plain values only, size limit; a safety copy
     <key>.beforeImport is kept before replacing existing data) and a full erase (reset). Nothing is ever sent anywhere. */
(() => {
  'use strict';
  const KEY = 'siyb.iyb.peopleproductivity.v1';
  const MODULE_ID = 'peopleproductivity';
  const SCHEMA = 1;
  const nowIso = () => new Date().toISOString();
  const blank = () => ({ schemaVersion: SCHEMA, moduleId: MODULE_ID, language: null, lastSection: 'home', updatedAt: nowIso() });
  const isObj = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const storage = () => { try { return window.localStorage; } catch (_) { return null; } };
  let data = null; let available = true; let timer = null; let lastSaved = null; let dirty = false;
  const GROUPS = ['activities', 'assessments'];
  const FORMAT = 'siyb-tools.iyb-peopleproductivity.backup';
  const MAX_BYTES = 2 * 1024 * 1024;

  function load() {
    const ls = storage();
    if (!ls) { available = false; data = blank(); return data; }
    let raw = null;
    try { raw = ls.getItem(KEY); } catch (_) { available = false; data = blank(); return data; }
    if (!raw) { data = blank(); return data; }
    try {
      const p = JSON.parse(raw);
      if (!isObj(p) || p.moduleId !== MODULE_ID || typeof p.schemaVersion !== 'number' || p.schemaVersion > SCHEMA) throw new Error('shape');
      data = Object.assign(blank(), p);
      lastSaved = typeof p.updatedAt === 'string' ? p.updatedAt : null;
    } catch (_) {
      try { ls.setItem(KEY + '.unreadable', raw); } catch (__) { /* keep going */ }
      data = blank();
    }
    return data;
  }
  const ensure = () => data || load();
  function flush() {
    clearTimeout(timer); timer = null;
    if (!dirty) return true;
    const d = ensure(); d.updatedAt = nowIso(); d.language = (document.documentElement.lang === 'en') ? 'en' : 'ar';
    const ls = storage();
    if (!ls) { available = false; return false; }
    try { ls.setItem(KEY, JSON.stringify(d)); available = true; dirty = false; lastSaved = d.updatedAt; } catch (_) { available = false; return false; }
    return true;
  }
  const BAD = ['__proto__', 'constructor', 'prototype'];
  const get = (path, def) => {
    let o = ensure();
    for (const k of String(path).split('.')) { if (o == null || BAD.includes(k)) return def; o = o[k]; }
    return o === undefined ? def : o;
  };
  const set = (path, value) => {
    const keys = String(path).split('.');
    if (keys.some((k) => BAD.includes(k))) return;
    let o = ensure();
    keys.slice(0, -1).forEach((k) => { if (!isObj(o[k]) && !Array.isArray(o[k])) o[k] = {}; o = o[k]; });
    o[keys[keys.length - 1]] = value; dirty = true;
    clearTimeout(timer); timer = setTimeout(flush, 350);
  };
  function reset() {
    clearTimeout(timer); timer = null; data = blank(); lastSaved = null; dirty = false;
    const ls = storage();
    try { if (ls) { ls.removeItem(KEY); ls.removeItem(KEY + '.unreadable'); ls.removeItem(KEY + '.beforeImport'); } } catch (_) { /* ignore */ }
  }
  const filled = (v) => (v && typeof v === 'object') ? Object.values(v).some(filled) : (v === true || typeof v === 'number' || (typeof v === 'string' && v.trim() !== ''));
  const hasData = () => { const d = ensure(); return GROUPS.some((g) => filled(d[g])); };
  function leafOk(v, depth) {
    if (depth > 6) return false;
    if (v === null || typeof v === 'boolean') return true;
    if (typeof v === 'string') return v.length <= 50000;
    if (typeof v === 'number') return Number.isFinite(v);
    if (Array.isArray(v)) return v.length <= 2000 && v.every((x) => leafOk(x, depth + 1));
    if (isObj(v)) return Object.keys(v).every((k) => k.length <= 120 && !BAD.includes(k) && leafOk(v[k], depth + 1));
    return false;
  }
  function exportJson() {
    flush(); const d = ensure(); const out = { schemaVersion: SCHEMA, moduleId: MODULE_ID, language: d.language, lastSection: 'home', updatedAt: d.updatedAt };
    GROUPS.forEach((g) => { if (d[g] !== undefined) out[g] = d[g]; });
    return JSON.stringify({ format: FORMAT, schemaVersion: SCHEMA, exportedAt: nowIso(), data: out }, null, 2);
  }
  /** Validates backup text WITHOUT changing anything -> { ok, error?, data?, exportedAt?, groups? } */
  function parseBackup(text) {
    if (typeof text !== 'string' || text.length > MAX_BYTES) return { ok: false, error: 'too-large' };
    let p; try { p = JSON.parse(text); } catch (_) { return { ok: false, error: 'invalid-json' }; }
    if (!isObj(p) || p.format !== FORMAT || !isObj(p.data)) return { ok: false, error: 'not-pp-backup' };
    const d = p.data;
    if (d.moduleId !== MODULE_ID) return { ok: false, error: 'not-pp-backup' };
    if (typeof d.schemaVersion !== 'number' || d.schemaVersion < 1 || d.schemaVersion > SCHEMA) return { ok: false, error: 'unsupported-version' };
    const clean = blank(); const groups = [];
    for (const g of GROUPS) {
      if (d[g] === undefined) continue;
      if (!isObj(d[g]) || !leafOk(d[g], 0)) return { ok: false, error: 'invalid-structure' };
      clean[g] = d[g]; groups.push(g);
    }
    return { ok: true, data: clean, exportedAt: typeof p.exportedAt === 'string' ? p.exportedAt : null, groups };
  }
  /** Replaces the module data with an already validated backup; keeps a safety copy of the current data on this device. */
  function applyBackup(parsed) {
    if (!parsed || !parsed.ok) return false;
    const ls = storage();
    if (ls && hasData()) { try { ls.setItem(KEY + '.beforeImport', JSON.stringify(ensure())); } catch (_) { /* best effort */ } }
    clearTimeout(timer); timer = null; data = parsed.data; dirty = true; return flush();
  }
  window.addEventListener('pagehide', () => { if (timer) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) flush(); });

  window.SIYBPeopleProductivityStore = { KEY, MODULE_ID, SCHEMA, get, set, reset, flush, hasData, exportJson, parseBackup, applyBackup, FORMAT, GROUPS, status() { ensure(); return { available, lastSaved }; } };
})();
