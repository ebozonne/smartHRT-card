/**
 * SmartHRT Card — Custom Lovelace Card for Home Assistant
 * Same file in the SmartHRT Card integration (smartHRT-card2, frontend/) and in the
 * legacy smartHRT-card dashboard plugin (dist/).
 * type: custom:smarthrt-card
 * device_id: abc123  # SmartHRT device (set by the visual editor) — preferred
 * prefix: room       # legacy alternative: entity_id prefix of the SmartHRT instance
 * name: Room         # optional (default: device name)
 * min_temp: 13       # optional, default 13 (display range only)
 * max_temp: 26       # optional, default 26 (display range only)
 * history_days: 10   # optional, expert chart window
 * alarm: true        # optional, ⏰ alarm link button (needs the smarthrt_card integration)
 */

// SmartHRT entities by (domain/translation_key) on the SmartHRT device: language
// independent (entity registry, frontend hass.entities). Suffix lookup is the fallback.
const SMARTHRT_TK = {
  sensor_state: 'sensor/state',
  sensor_temp_int: 'sensor/interior_temp',
  sensor_relay: 'sensor/recovery_start_timestamp',
  sensor_stop: 'sensor/recoverycalc_hour_timestamp',
  sensor_time_to: 'sensor/time_to_recovery',
  number_setpoint: 'number/setpoint',
  time_stop: 'time/recoverycalc_hour',
  time_target: 'time/target_hour',
  switch_enabled: 'switch/smartheating_mode',
  sensor_rcth: 'sensor/rcth_sensor',
  sensor_uwind: 'sensor/wind_speed',
  sensor_uwind_avg: 'sensor/wind_avg',
  number_rcth_lw: 'number/rcth_lw',
  number_rcth_hw: 'number/rcth_hw',
  number_relax: 'number/relaxation',
  switch_adaptive: 'switch/adaptive_mode',
};

const SMARTHRT_REQUIRED_KEYS = [
  'sensor_state', 'sensor_temp_int', 'sensor_relay', 'sensor_time_to',
  'label_time_to', 'number_setpoint', 'time_stop', 'time_target',
  'switch_enabled', 'sensor_rcth', 'sensor_uwind', 'number_rcth_lw',
  'number_rcth_hw', 'number_relax', 'switch_adaptive',
  'label_stop', 'label_relay', 'label_target', 'dialog_stop', 'dialog_target',
  'dialog_title', 'btn_cancel',
];

// Runtime fallback if translation files are unavailable.
const SMARTHRT_EN_FALLBACK = {
  sensor_state: 'machine_state',
  sensor_temp_int: 'interior_temperature',
  sensor_relay: 'recovery_start_time',
  sensor_time_to: 'time_to_recovery',
  label_time_to: 'Until start',
  number_setpoint: 'set_point',
  time_stop: 'heating_stop_hour',
  time_target: 'target_hour',
  switch_enabled: 'smart_heating_mode',
  sensor_rcth: 'rcth',
  sensor_uwind: 'wind_speed',
  sensor_uwind_avg: 'average_wind_4h',
  // Alarm link (smarthrt_card integration): UI hidden if the integration is absent
  label_alarm: 'Alarm',
  title_alarm: 'Target hour follows the phone\'s next alarm',
  label_alarm_source: 'Phone',
  label_alarm_none: 'None',
  number_rcth_lw: 'rcth_low_wind',
  number_rcth_hw: 'rcth_high_wind',
  number_relax: 'relaxation_factor',
  switch_adaptive: 'adaptive_mode',
  label_stop: 'Stop',
  label_relay: 'Start',
  label_target: 'Target',
  dialog_stop: 'Stop time',
  dialog_target: 'Target time',
  dialog_title: 'Edit time',
  btn_cancel: 'Cancel',
  label_loading: 'Loading…',
  label_no_history: 'No historical data',
  label_current: 'current',
  label_measured: 'Measured',
  label_model: 'Current model',
  title_details: 'RCth details',
  title_back: 'Back',
  title_expert: 'Expert mode',
  title_adaptive: 'Adaptive mode on/off',
  sensor_stop: 'heating_stop_hour',
  label_time_to_stop: 'Until stop',
  // Visual editor
  editor_device_id: 'SmartHRT instance',
  editor_name: 'Name',
  editor_min_temp: 'Min temperature',
  editor_max_temp: 'Max temperature',
  editor_history_days: 'Expert chart history (days)',
  editor_alarm: 'Alarm link button (⏰)',
  // Upgrade info shown when the card runs without the smarthrt_card integration
  title_info: 'New: alarm link — how to upgrade',
  info_title: 'SmartHRT Card is now an integration',
  info_intro: 'The new version adds the ⏰ alarm link (the target hour follows your phone\'s next alarm). It is installed as an integration that also provides this card.',
  info_step1: 'Press "Open in HACS" (or HACS → ⋮ → Custom repositories: add https://github.com/ebozonne/smartHRT-card2 with the type "Integration"), then download "SmartHRT Card 2".',
  info_step2: 'Restart Home Assistant, then press "Add the integration" (or Settings → Devices & services → Add integration → "SmartHRT Card").',
  info_step3: 'HACS: remove the old "SmartHRT Card" dashboard plugin, then reload the page. Your dashboards keep working unchanged.',
  info_dismiss: 'Do not show again',
  info_close: 'Close',
  info_link_hacs: 'Open in HACS',
  info_link_add: 'Add the integration',
  info_link_github: 'Instructions on GitHub',
  // Cleanup info: integration installed, old dashboard plugin still installed
  title_cleanup: 'Old SmartHRT Card plugin still installed',
  cleanup_title: 'Remove the old SmartHRT Card plugin',
  cleanup_intro: 'The SmartHRT Card integration now provides this card. The old "SmartHRT Card" dashboard plugin is still installed: it is no longer needed and may load an outdated card.',
  cleanup_step1: 'Press "Open the old plugin in HACS", then ⋮ → Remove.',
  cleanup_step2: 'Reload the page. Your dashboards keep working unchanged.',
  info_link_plugin: 'Open the old plugin in HACS',
};

// My Home Assistant links (standard redirect service): open on the user's own instance.
const SMARTHRT_LINK_HACS = 'https://my.home-assistant.io/redirect/hacs_repository/?owner=ebozonne&repository=smartHRT-card2&category=integration';
const SMARTHRT_LINK_ADD = 'https://my.home-assistant.io/redirect/config_flow_start/?domain=smarthrt_card';
const SMARTHRT_LINK_REPO = 'https://github.com/ebozonne/smartHRT-card2#readme';
const SMARTHRT_LINK_PLUGIN = 'https://my.home-assistant.io/redirect/hacs_repository/?owner=ebozonne&repository=smartHRT-card&category=plugin';
const SMARTHRT_CLEANUP_DISMISS_KEY = 'smarthrt-card.cleanup-info-dismissed';

// Every copy of this module records where it was loaded from (before the define
// guard), so the integration's copy can tell that the legacy plugin is still loaded.
(window.__SMARTHRT_CARD_SOURCES = window.__SMARTHRT_CARD_SOURCES || []).push(import.meta.url);
const SMARTHRT_INTEGRATION_PATH = '/smarthrt_card_static/';
const smarthrtIsLegacyUrl = (u) => /smarthrt-card\.js/i.test(u) && !u.includes(SMARTHRT_INTEGRATION_PATH);
let SMARTHRT_LEGACY_RESOURCE = null; // null = unknown yet, then true/false (admin users only)
let SMARTHRT_LEGACY_CHECK = null;

/**
 * Is the old smartHRT-card dashboard plugin still installed?
 * 1. Lovelace resources (readable by admins): catches any plugin version, even one
 *    that did not load because this module defined the card first.
 * 2. Fallback: another copy of this module was loaded from outside the integration.
 */
function smarthrtLegacyPluginPresent(hass) {
  if (!SMARTHRT_LEGACY_CHECK && hass?.callWS && hass.user?.is_admin) {
    SMARTHRT_LEGACY_CHECK = hass.callWS({ type: 'lovelace/resources' })
      .then((res) => { SMARTHRT_LEGACY_RESOURCE = res.some((x) => smarthrtIsLegacyUrl(x.url || '')); })
      .catch(() => { SMARTHRT_LEGACY_RESOURCE = false; });
  }
  return SMARTHRT_LEGACY_RESOURCE === true
    || window.__SMARTHRT_CARD_SOURCES.some(smarthrtIsLegacyUrl);
}

let SMARTHRT_KEYS = { ...SMARTHRT_EN_FALLBACK, mode_values: {} };
const SMARTHRT_INFO_DISMISS_KEY = 'smarthrt-card.upgrade-info-dismissed';
const SMARTHRT_TRANSLATION_CACHE = {};
const SMARTHRT_LANGS = ['de', 'en', 'es', 'fr', 'it'];
// Optional keys: present in translations/*.json but not required (older packs stay valid).
const SMARTHRT_OPTIONAL_KEYS = ['sensor_uwind_avg', 'sensor_stop'];
const SMARTHRT_ENTITY_SUFFIX_KEYS = [...SMARTHRT_REQUIRED_KEYS, ...SMARTHRT_OPTIONAL_KEYS].filter(
  (k) => /^(sensor|number|switch|select|time)_/.test(k),
);
let SMARTHRT_LANGS_PREFETCHED = false;
const SMARTHRT_MODE_VALUES_BASE = {
  'initializing':    { label: 'INIT',       color: '#78909c', icon: '○' },
  'heating_on':      { label: 'ON',         color: '#ef4444', icon: '●' },
  'detecting_lag':   { label: 'LAG',        color: '#f59e0b', icon: '◐' },
  'monitoring':      { label: 'MONITORING', color: '#3b82f6', icon: '◉' },
  'recovery':        { label: 'BOOST',      color: '#ef4444', icon: '●' },
  'heating_process': { label: 'BOOST',      color: '#ef4444', icon: '●' },
  'unknown':         { label: '?',          color: '#78909c', icon: '○' },
};

// Temperature color scale -10°C → 42°C
const TEMP_CS = [
  { t:-10, r:26,  g:26,  b:26  },
  { t: -3, r:220, g:208, b:255 },
  { t:  3, r:255, g:255, b:255 },
  { t: 10, r:193, g:232, b:255 },
  { t: 15, r:142, g:185, b:245 },
  { t: 17, r:161, g:214, b:178 },
  { t: 20, r:254, g:243, b:199 },
  { t: 25, r:255, g:179, b:138 },
  { t: 30, r:229, g:115, b:115 },
  { t: 35, r:94,  g:39,  b:26  },
  { t: 42, r:0,   g:0,   b:0   },
];
function tempToColor(temp) {
  const t = Math.max(-10, Math.min(42, temp));
  let lo = TEMP_CS[0], hi = TEMP_CS[TEMP_CS.length-1];
  for (let i = 0; i < TEMP_CS.length-1; i++) {
    if (t >= TEMP_CS[i].t && t <= TEMP_CS[i+1].t) { lo = TEMP_CS[i]; hi = TEMP_CS[i+1]; break; }
  }
  const f = lo.t === hi.t ? 0 : (t - lo.t) / (hi.t - lo.t);
  const rv = Math.round(lo.r + f*(hi.r-lo.r));
  const gv = Math.round(lo.g + f*(hi.g-lo.g));
  const bv = Math.round(lo.b + f*(hi.b-lo.b));
  return `#${rv.toString(16).padStart(2,'0')}${gv.toString(16).padStart(2,'0')}${bv.toString(16).padStart(2,'0')}`;
}

class SmartHRTCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null;
    this._config = null;
    this._dragging = false;
    this._rendered = false;
    this._locked = true;
    this._dialogSuffix = null;
    this._svgReady = false;
    this._el = null;
    this._expertMode = false;
    this._activeLang = null;
    this._langApplySeq = 0;
    this._expertData = null; // cached history data
    this._svgId = 'shrt' + Math.random().toString(36).slice(2, 9); // unique SVG ids per card
    this._expertLoading = false;
    this._onMouseMove = (e) => this._onDrag(e);
    this._onTouchMove = (e) => this._onDrag(e);
    this._onMouseUp   = () => this._endDrag();
    this._onTouchEnd  = () => this._endDrag();
  }

  disconnectedCallback() {
    window.removeEventListener('mousemove', this._onMouseMove);
    window.removeEventListener('touchmove', this._onTouchMove);
    window.removeEventListener('mouseup',   this._onMouseUp);
    window.removeEventListener('touchend',  this._onTouchEnd);
  }

  setConfig(config) {
    if (!config.device_id && !config.prefix) {
      throw new Error('SmartHRT Card: choose a SmartHRT instance ("device_id", or legacy "prefix").');
    }
    const prefix = config.prefix || '';
    this._config = {
      device_id: config.device_id || null,
      prefix,
      // Explicit name, else device name (resolved later), else capitalized prefix.
      name:     config.name || '',
      min_temp: config.min_temp ?? 13,
      max_temp: config.max_temp ?? 26,
      // Expert chart: history window (days). The recorder keeps 10 days by default.
      history_days: Math.max(1, Math.min(60, Number(config.history_days) || 10)),
      alarm: config.alarm !== false,
      show_upgrade_info: config.show_upgrade_info === true, // test switch for the (i) panel
    };
    this._devIndexCache = null;
    // Config changed after first render (visual editor preview): rebuild the front face.
    if (this._rendered) { this._rendered = false; this._expertMode = false; if (this._hass) this.hass = this._hass; }
  }

  // ── SmartHRT instance resolution ─────────────────────────────────────
  /** SmartHRT device id: from config, else from the legacy prefix (via its state sensor). */
  _deviceId() {
    if (this._config.device_id) return this._config.device_id;
    const ents = this._hass?.entities;
    if (!ents) return null;
    const id = this._eidBySuffix('sensor_state');
    return ents[id]?.platform === 'smarthrt' ? ents[id].device_id : null;
  }

  /** Map "domain/translation_key" → entity_id for the SmartHRT device (cached). */
  _devIndex() {
    const ents = this._hass?.entities;
    const dev = this._deviceId();
    if (!ents || !dev) return null;
    const c = this._devIndexCache;
    if (c && c.ents === ents && c.dev === dev) return c.map;
    const map = {};
    for (const e of Object.values(ents)) {
      if (e.device_id !== dev || e.platform !== 'smarthrt' || !e.translation_key) continue;
      map[`${e.entity_id.split('.')[0]}/${e.translation_key}`] = e.entity_id;
    }
    this._devIndexCache = { ents, dev, map };
    return map;
  }

  _displayName() {
    if (this._config.name) return this._config.name;
    const dev = this._hass?.devices?.[this._deviceId()];
    if (dev) return dev.name_by_user || dev.name;
    const p = this._config.prefix;
    return p ? p.charAt(0).toUpperCase() + p.slice(1) : 'SmartHRT';
  }

  set hass(hass) {
    this._hass = hass;
    this._applyLanguageKeys();
    try {
      if (!this._rendered) { this._render(); this._rendered = true; }
      else this._update();
    } catch(e) {
      console.error('SmartHRT Card error:', e);
      this.shadowRoot.innerHTML = `<ha-card style="padding:12px;color:red;font-size:0.8em;">
        <b>SmartHRT Card error</b><br>${e.message}<br><pre>${e.stack}</pre></ha-card>`;
    }
  }

  _entityDomain(key) {
    if (key.startsWith('sensor')) return 'sensor';
    if (key.startsWith('number')) return 'number';
    if (key.startsWith('switch')) return 'switch';
    if (key.startsWith('select')) return 'select';
    return 'time';
  }

  _suffixCandidates(key) {
    const order = [];
    const uiLang = this._getHaLang();
    order.push(uiLang);
    if (uiLang !== 'en') order.push('en');
    SMARTHRT_LANGS.forEach((lang) => {
      if (!order.includes(lang)) order.push(lang);
    });

    const seen = new Set();
    const candidates = [];
    const trySuffix = (suffix) => {
      if (typeof suffix !== 'string' || !suffix || seen.has(suffix)) return;
      seen.add(suffix);
      candidates.push(suffix);
    };

    order.forEach((lang) => {
      const pack = SMARTHRT_TRANSLATION_CACHE[lang];
      if (pack) trySuffix(pack[key]);
    });
    trySuffix(SMARTHRT_KEYS[key]);
    trySuffix(SMARTHRT_EN_FALLBACK[key]);

    if (!candidates.length) {
      trySuffix(SMARTHRT_EN_FALLBACK[key] || key.replace(/^[^_]+_/, ''));
    }
    return candidates;
  }

  /** entity_id for a card key: by device + translation_key, else by translated suffix. */
  _eid(key) {
    const tk = SMARTHRT_TK[key];
    const byDevice = tk ? this._devIndex()?.[tk] : null;
    return byDevice || this._eidBySuffix(key);
  }

  _eidBySuffix(key) {
    const domain = this._entityDomain(key);
    const prefix = this._config.prefix;
    const candidates = this._suffixCandidates(key);
    const states = this._hass?.states;
    if (states) {
      for (const suffix of candidates) {
        const id = `${domain}.${prefix}_${suffix}`;
        if (states[id]) return id;
      }
    }
    return `${domain}.${prefix}_${candidates[0]}`;
  }
  _tr(key) { return SMARTHRT_KEYS[key] ?? SMARTHRT_EN_FALLBACK[key]; }
  _estate(key) { return this._hass?.states[this._eid(key)]?.state ?? null; }
  _eattr(key, attr) { return this._hass?.states[this._eid(key)]?.attributes?.[attr] ?? null; }

  _getHaLang() {
    const raw = this._hass?.language
      || this._hass?.locale?.language
      || this._hass?.selectedLanguage
      || 'en';
    return String(raw).toLowerCase().split(/[_-]/)[0];
  }

  _buildModeValues(modeLabels) {
    const values = { ...SMARTHRT_MODE_VALUES_BASE };
    const labels = modeLabels || {};
    Object.keys(SMARTHRT_MODE_VALUES_BASE).forEach((canonical) => {
      const localized = labels[canonical];
      if (typeof localized === 'string' && localized.trim()) {
        values[localized.toLowerCase()] = SMARTHRT_MODE_VALUES_BASE[canonical];
      }
    });
    return values;
  }

  _isValidTranslationPayload(payload) {
    if (!payload || typeof payload !== 'object' || !payload.smarthrt_keys) return false;
    return SMARTHRT_REQUIRED_KEYS.every((k) => typeof payload.smarthrt_keys[k] === 'string');
  }

  async _loadLangKeys(lang) {
    if (SMARTHRT_TRANSLATION_CACHE[lang]) return SMARTHRT_TRANSLATION_CACHE[lang];
    const scriptUrl = new URL(import.meta.url);
    // Reuse the script's own query (?t=… dev cache-buster, ?hacstag=… with HACS) so
    // translation files are refreshed together with the card instead of staying cached.
    const url = new URL(`translations/${lang}.json${scriptUrl.search}`, scriptUrl).href;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`Cannot load ${url}`);
    const payload = await resp.json();
    if (!this._isValidTranslationPayload(payload)) {
      throw new Error(`Invalid translation payload for ${lang}`);
    }
    const pack = {
      ...payload.smarthrt_keys,
      mode_values: this._buildModeValues(payload.mode_values),
    };
    SMARTHRT_TRANSLATION_CACHE[lang] = pack;
    return pack;
  }

  _prefetchAllLangKeys() {
    if (SMARTHRT_LANGS_PREFETCHED) return;
    SMARTHRT_LANGS_PREFETCHED = true;
    SMARTHRT_LANGS.forEach((lang) => {
      this._loadLangKeys(lang).catch(() => {});
    });
  }

  _applyLanguageKeys() {
    const lang = this._getHaLang();
    if (this._activeLang === lang) return;
    this._activeLang = lang;
    const seq = ++this._langApplySeq;

    this._prefetchAllLangKeys();

    this._loadLangKeys(lang)
      .catch(() => this._loadLangKeys('en'))
      .catch(() => ({ ...SMARTHRT_EN_FALLBACK, mode_values: this._buildModeValues({}) }))
      .then((pack) => {
        if (seq !== this._langApplySeq) return;
        SMARTHRT_KEYS = pack;
        if (this._rendered) this._update();
      });
  }

  // Light/dark only tunes shadows and the input color-scheme; text, grid and axis
  // colors come from the theme CSS variables. Official signal: hass.themes.darkMode.
  _isDark() {
    const dm = this._hass?.themes?.darkMode;
    if (typeof dm === 'boolean') return dm;
    // Fallback: luminance of the computed card background (any CSS color format).
    const probe = this.shadowRoot?.querySelector('ha-card') || this;
    const m = getComputedStyle(probe).backgroundColor.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);
    if (!m) return false;
    const [r, g, b] = m.slice(1, 4).map(Number);
    return (r*0.299 + g*0.587 + b*0.114) < 128;
  }
  _hexToRgba(hex, a) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return m ? `rgba(${parseInt(m[1],16)},${parseInt(m[2],16)},${parseInt(m[3],16)},${a})` : `rgba(120,144,156,${a})`;
  }
  _datetimeToLocalHHMM(raw) {
    try {
      const dt = new Date(raw.replace(' ', 'T'));
      return new Intl.DateTimeFormat(undefined, { hour:'2-digit', minute:'2-digit', hour12:false }).format(dt);
    } catch(e) { return raw; }
  }
  _modeInfo(mode) {
    const key = (mode || '').toLowerCase();
    const info = SMARTHRT_KEYS.mode_values[key]
              || SMARTHRT_MODE_VALUES_BASE[key]
              || { label: mode||'—', color: '#78909c', icon: '○' };
    return { ...info, glow: this._hexToRgba(info.color, 0.3) };
  }
  _polarToXY(cx, cy, r, deg) {
    const rad = (deg-90) * Math.PI / 180;
    return { x: cx + r*Math.cos(rad), y: cy + r*Math.sin(rad) };
  }
  _arc(cx, cy, r, a1, a2) {
    const s = this._polarToXY(cx,cy,r,a1), e = this._polarToXY(cx,cy,r,a2);
    return `M${s.x.toFixed(2)} ${s.y.toFixed(2)} A${r} ${r} 0 ${a2-a1>180?1:0} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
  }
  _tempToAngle(t, mn, mx) {
    return -135 + Math.max(0, Math.min(1, (t-mn)/(mx-mn))) * 270;
  }

  // ── Expert mode: fetch history and build scatter pairs ───────────────
  async _fetchExpertData() {
    this._expertLoading = true;
    this._renderExpert();
    try {
      const days  = this._config.history_days;
      const now   = Date.now();
      const start = new Date(now - days * 24 * 3600 * 1000).toISOString();
      const end   = new Date(now).toISOString();
      const rcthId     = this._eid('sensor_rcth');
      const windAvgId  = this._eid('sensor_uwind_avg');
      const windInstId = this._eid('sensor_uwind');
      // WITH attributes (no `no_attributes`): the real learning measurement of each
      // night is published in the `rcth_calculated` attribute of the RCth sensor,
      // and the sensor state itself may not change (attribute-only update).
      const url = `history/period/${start}?end_time=${encodeURIComponent(end)}`
        + `&filter_entity_id=${rcthId},${windAvgId},${windInstId}&significant_changes_only=0`;
      const raw = await this._hass.callApi('GET', url);

      // raw = [[{entity_id, state, attributes, last_updated}, ...], ...]
      const findSeries = (id) => raw.find(s => s.length && s[0].entity_id === id) || [];
      const rcthSeries = findSeries(rcthId);
      const toWindSeries = (series) => series
        .map(p => ({ t: new Date(p.last_updated || p.last_changed).getTime(), v: parseFloat(p.state) }))
        .filter(p => !isNaN(p.v));
      let windSeries = toWindSeries(findSeries(windAvgId));
      // Fallback if the 4h-average sensor is absent: instantaneous wind
      if (!windSeries.length) windSeries = toWindSeries(findSeries(windInstId));

      // The model learns RCth against the 4h-average wind (ADR-013). One point per
      // night = (average wind at calculation time, rcth_calculated).
      // Skipped: index 0 (initial state at window start, not an event in the window),
      // zero values (HA restart resets rcth_calculated and the wind sensors to 0).
      const pairs = [];
      let prevCalc = null;
      rcthSeries.forEach((rp, i) => {
        const calc = parseFloat(rp.attributes?.rcth_calculated);
        const isNew = !isNaN(calc) && calc > 0 && calc !== prevCalc;
        if (!isNaN(calc)) prevCalc = calc;
        if (i === 0 || !isNew) return;
        const t = new Date(rp.last_updated || rp.last_changed).getTime();
        let best = null; // last wind value at or before t
        for (const w of windSeries) {
          if (w.t <= t) best = w; else break; // series are chronological
        }
        if (best && best.v > 0) pairs.push({ u: best.v, rc: calc, t });
      });
      this._expertData = pairs;
    } catch(e) {
      console.error('SmartHRT expert fetch error:', e);
      this._expertData = [];
    }
    this._expertLoading = false;
    this._renderExpert();
  }

  // ── Toggle expert mode ───────────────────────────────────────────────
  _toggleExpert() {
    this._expertMode = !this._expertMode;
    if (this._expertMode) {
      // Mémoriser la hauteur exacte du recto avant de basculer
      const card = this.shadowRoot.querySelector('ha-card');
      this._frontHeight = card ? card.getBoundingClientRect().height : null;
      this._expertData = null;
      this._renderExpert();
      this._fetchExpertData();
    } else {
      this._frontHeight = null;
      this._renderFront();
      this._update();
    }
    // Update gear icon state
    const gear = this.shadowRoot.getElementById('btn-expert');
    if (gear) gear.classList.toggle('active', this._expertMode);
  }

  _render() {
    this._renderFront();
  }

  // ── Front face render ────────────────────────────────────────────────
  _renderFront() {
    const dark = this._isDark();
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; container-type: inline-size; }
        ha-card { display: block; }
        .card-inner { overflow: hidden; padding: 6px 10px 10px; position: relative; }
        .thermo-wrap { position: relative; width: 160px; height: 160px; margin: 0 auto -5px; }
        .thermo-wrap.unlocked { cursor: grab; }
        .thermo-wrap.unlocked:active { cursor: grabbing; user-select: none; }
        .thermo-svg { position: absolute; top: 0; left: 0; }
        .thermo-center {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%,-50%);
          text-align: center; pointer-events: none; width: 120px;
        }
        .mode-icon  { font-size: 1.1em; line-height: 1; margin-bottom: 2px; pointer-events: all; cursor: pointer; }
        .mode-label { font-size: 0.58em; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 5px; pointer-events: all; cursor: pointer; }
        .tsp-value  { font-size: 2em; font-weight: 300; line-height: 1; }
        .tsp-unit   { font-size: 0.45em; color: var(--secondary-text-color); vertical-align: super; }
        .current-temp { font-size: 0.8em; color: var(--secondary-text-color); margin-top: 4px; cursor: pointer; text-decoration: underline dotted; pointer-events: all; }
        .switch-toggle { position: absolute; top: 6px; left: 6px; width: 34px; height: 20px; z-index: 10; cursor: pointer; }
        .switch-toggle input { opacity: 0; width: 0; height: 0; position: absolute; }
        .switch-track { position: absolute; inset: 0; border-radius: 20px; background: var(--divider-color); transition: background 0.25s; }
        .switch-toggle input:checked + .switch-track { background: var(--primary-color); }
        .switch-knob { position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: white; transition: transform 0.25s; box-shadow: 0 1px 3px rgba(0,0,0,0.3); pointer-events: none; }
        .switch-toggle input:checked ~ .switch-knob { transform: translateX(14px); }
        .btn-expert {
          position: absolute; top: 4px; right: 6px; z-index: 10;
          background: none; border: none; cursor: pointer;
          font-size: 1.4em; color: var(--secondary-text-color);
          opacity: 0.45; padding: 2px; line-height: 1;
          transition: opacity 0.2s;
        }
        .btn-expert:hover { opacity: 0.9; }
        .btn-info { position: absolute; top: 6px; right: 34px; z-index: 10; width: 22px; height: 22px; border-radius: 50%; border: none; cursor: pointer; background: var(--primary-color); color: var(--text-primary-color, white); font: italic 700 13px/22px Georgia, serif; padding: 0; box-shadow: 0 0 0 3px rgba(3,169,244,0.25); animation: shrt-pulse 2.4s ease-in-out 3; }
        .btn-info[hidden] { display: none; }
        @keyframes shrt-pulse { 50% { box-shadow: 0 0 0 7px rgba(3,169,244,0); } }
        .info-box { text-align: left; max-width: 420px; user-select: text; -webkit-user-select: text; }
        .info-link { display: inline-block; margin-top: 6px; padding: 5px 12px; border-radius: 16px; background: var(--primary-color); color: var(--text-primary-color, white); text-decoration: none; font-size: 0.9em; font-weight: 600; }
        .info-link.secondary { background: transparent; color: var(--primary-color); border: 1px solid var(--primary-color); }
        .info-links { text-align: center; margin: 4px 0 12px; }
        .info-box h3 { text-align: center; }
        .info-box p, .info-box li { font-size: 0.9em; line-height: 1.4; }
        .info-box ol { padding-left: 1.2em; margin: 8px 0 14px; }
        .info-box li { margin-bottom: 6px; word-break: break-word; }
        .btn-expert.active { opacity: 1; color: var(--primary-color); }
        .controls-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; gap: 8px; }
        .card-title { font-size: 0.75em; font-weight: 700; text-transform: uppercase; color: var(--secondary-text-color); cursor: pointer; flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .time-to-relay { font-size: 0.75em; color: var(--secondary-text-color); text-align: right; flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; }
        .btn-group { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
        .adj-btn, .lock-btn { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--divider-color); background: transparent; color: var(--secondary-text-color); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
        .lock-btn.locked   { border-color: var(--divider-color); filter: grayscale(0) brightness(1); background: var(--secondary-background-color); box-shadow: inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -2px 4px rgba(0,0,0,0.35); }
        .lock-btn.unlocked { border-color: var(--divider-color); filter: grayscale(1) brightness(0.5); opacity: 0.6; }
        .adj-btn.active    { color: var(--primary-color); border-color: var(--divider-color); background: var(--secondary-background-color); box-shadow: inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -2px 4px rgba(0,0,0,0.35); opacity: 0.85; }
        .adj-btn:disabled  { opacity: 0.35; cursor: default; color: var(--primary-text-color); }
        .time-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
        .time-block { background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 10px; padding: 8px 10px; cursor: pointer; text-align: center; }
        .time-block.readonly { cursor: default; opacity: 0.35; }
        .time-block.dimmed { cursor: default; background: rgba(128,128,128,0.06); border-color: rgba(128,128,128,0.15); }
        .time-block.dimmed .time-block-label,
        .time-block.dimmed .time-block-value { color: rgba(128,128,128,0.45); }
        .time-block.dimmed .emoji { filter: grayscale(1) brightness(0.8) opacity(0.4); }
        .time-block-label { font-size: 0.6em; font-weight: 600; color: var(--secondary-text-color); text-transform: uppercase; }
        .time-block-label .emoji { font-size: 1.9em; line-height: 1; display: block; margin-bottom: 2px; filter: grayscale(1) brightness(0.5); }
        .time-block-value { font-size: 1.2em; font-weight: 300; }
        .tick       { stroke: var(--divider-color); stroke-width: 1.5; }
        .tick-major { stroke: var(--secondary-text-color); stroke-width: 2; opacity: 0.4; }
        .dialog-overlay { display: none; position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,0.7); align-items: center; justify-content: center; backdrop-filter: blur(2px); }
        .dialog-overlay.open { display: flex; }
        .dialog-box { background: var(--ha-card-background, var(--card-background-color, white)); border-radius: var(--ha-card-border-radius, 12px); border: 1px solid var(--divider-color); padding: 24px; min-width: 260px; text-align: center; color: var(--primary-text-color); box-shadow: 0 8px 25px rgba(0,0,0,0.5); }
        .dialog-box h3 { margin: 0 0 15px; font-size: 0.9em; text-transform: uppercase; color: var(--secondary-text-color); letter-spacing: 0.1em; }
        .dialog-box input { font-size: 2.5em; width: 100%; text-align: center; margin: 15px 0; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); outline: none; padding: 10px 0; color-scheme: ${dark ? 'dark' : 'light'}; }
        .dialog-btns { display: flex; gap: 12px; justify-content: center; margin-top: 10px; }
        .dialog-alarm { display: flex; gap: 8px; align-items: center; justify-content: center; flex-wrap: wrap; }
        .dialog-alarm[hidden] { display: none; }
        .alarm-toggle { border: 1px solid var(--divider-color); background: transparent; color: var(--secondary-text-color); border-radius: 18px; padding: 6px 14px; cursor: pointer; font-size: 0.95em; filter: grayscale(1); opacity: 0.7; }
        .alarm-toggle.on { background: var(--primary-color); color: var(--text-primary-color, white); border-color: var(--primary-color); filter: none; opacity: 1; }
        .alarm-source { max-width: 100%; padding: 6px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); }
        .dialog-box input:disabled { opacity: 0.45; }
        .btn-ok     { background: var(--primary-color); color: var(--text-primary-color, white); border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; }
        .btn-cancel { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); padding: 10px 20px; border-radius: 8px; cursor: pointer; }
        @container (max-width: 219px) {
          .card-inner { padding: 4px 6px 8px; }
          .thermo-wrap { width: 130px; height: 130px; }
          .thermo-svg  { width: 130px; height: 130px; }
          .tsp-value   { font-size: 1.65em; }
          .current-temp { font-size: 0.7em; }
          .adj-btn, .lock-btn { width: 26px; height: 26px; font-size: 0.9em; }
          .btn-group { gap: 4px; }
          .controls-row { gap: 4px; }
          .card-title, .time-to-relay { font-size: 0.65em; }
          .time-block { padding: 5px 6px; }
          .time-block-label .emoji { font-size: 1.5em; }
          .time-block-value { font-size: 1em; }
          .time-row { gap: 4px; }
        }
      </style>
      <ha-card><div class="card-inner">
        <label class="switch-toggle" title="SmartHRT on/off">
          <input type="checkbox" id="switch-enabled" checked>
          <div class="switch-track"></div>
          <div class="switch-knob"></div>
        </label>
        <button class="btn-expert${this._expertMode ? ' active' : ''}" id="btn-expert" title="${this._tr('title_expert')}">⚙</button>
        <button class="btn-info" id="btn-info" title="${this._tr('title_info')}" hidden>i</button>
        <div class="thermo-wrap locked" id="thermo-wrap">
          <svg class="thermo-svg" id="thermo-svg" width="160" height="160" viewBox="0 0 200 200"></svg>
          <div class="thermo-center">
            <div class="mode-icon" id="mode-icon">○</div>
            <div class="mode-label" id="mode-label">—</div>
            <div class="tsp-value"><span id="tsp-val">—</span><span class="tsp-unit" id="tsp-unit">°C</span></div>
            <div class="current-temp" id="current-temp"></div>
          </div>
        </div>
        <div class="controls-row">
          <div class="card-title" id="card-title">—</div>
          <div class="btn-group">
            <button class="adj-btn" id="btn-minus" disabled>−</button>
            <button class="lock-btn locked" id="btn-lock">🔒</button>
            <button class="adj-btn" id="btn-plus" disabled>+</button>
          </div>
          <div class="time-to-relay" id="time-to-relay"></div>
        </div>
        <div class="time-row">
          <div class="time-block" id="block-stop">
            <div class="time-block-label"><span class="emoji">⏹</span>${SMARTHRT_KEYS.label_stop}</div>
            <div class="time-block-value" id="val-stop">—</div>
          </div>
          <div class="time-block readonly">
            <div class="time-block-label"><span class="emoji">🔥</span>${SMARTHRT_KEYS.label_relay}</div>
            <div class="time-block-value" id="val-relay">—</div>
          </div>
          <div class="time-block" id="block-target">
            <div class="time-block-label"><span class="emoji" id="target-emoji">🎯</span>${SMARTHRT_KEYS.label_target}</div>
            <div class="time-block-value" id="val-target">—</div>
          </div>
        </div>
      </div></ha-card>
      <div class="dialog-overlay" id="info-overlay">
        <div class="dialog-box info-box">
          <h3 id="info-title"></h3>
          <p id="info-intro"></p>
          <ol id="info-steps"></ol>
          <div class="info-links"><a class="info-link secondary" id="info-link-github" target="_blank" rel="noopener" href="${SMARTHRT_LINK_REPO}"></a></div>
          <div class="dialog-btns">
            <button class="btn-cancel" id="info-dismiss"></button>
            <button class="btn-ok" id="info-close"></button>
          </div>
        </div>
      </div>
      <div class="dialog-overlay" id="dialog-overlay">
        <div class="dialog-box">
          <h3 id="dialog-title">${SMARTHRT_KEYS.dialog_title}</h3>
          <div class="dialog-alarm" id="dialog-alarm" hidden>
            <button class="alarm-toggle" id="alarm-toggle" type="button" title="${this._tr('title_alarm')}">⏰ ${this._tr('label_alarm')}</button>
            <select class="alarm-source" id="alarm-source" title="${this._tr('label_alarm_source')}"></select>
          </div>
          <input type="time" id="dialog-input">
          <div class="dialog-btns">
            <button class="btn-cancel" id="dialog-cancel">${SMARTHRT_KEYS.btn_cancel}</button>
            <button class="btn-ok" id="dialog-ok">OK</button>
          </div>
        </div>
      </div>`;

    this._svgReady = false;
    this._el = {
      wrap:          this.shadowRoot.getElementById('thermo-wrap'),
      svg:           this.shadowRoot.getElementById('thermo-svg'),
      modeIcon:      this.shadowRoot.getElementById('mode-icon'),
      modeLabel:     this.shadowRoot.getElementById('mode-label'),
      tspVal:        this.shadowRoot.getElementById('tsp-val'),
      tspUnit:       this.shadowRoot.getElementById('tsp-unit'),
      curTemp:       this.shadowRoot.getElementById('current-temp'),
      cardTitle:     this.shadowRoot.getElementById('card-title'),
      valStop:       this.shadowRoot.getElementById('val-stop'),
      valRelay:      this.shadowRoot.getElementById('val-relay'),
      valTarget:     this.shadowRoot.getElementById('val-target'),
      timeTo:        this.shadowRoot.getElementById('time-to-relay'),
      switchEl:      this.shadowRoot.getElementById('switch-enabled'),
      blockStop:     this.shadowRoot.getElementById('block-stop'),
      blockTarget:   this.shadowRoot.getElementById('block-target'),
      dialogOverlay: this.shadowRoot.getElementById('dialog-overlay'),
      dialogInput:   this.shadowRoot.getElementById('dialog-input'),
      dialogAlarm:   this.shadowRoot.getElementById('dialog-alarm'),
      alarmToggle:   this.shadowRoot.getElementById('alarm-toggle'),
      alarmSource:   this.shadowRoot.getElementById('alarm-source'),
      targetEmoji:   this.shadowRoot.getElementById('target-emoji'),
      btnInfo:       this.shadowRoot.getElementById('btn-info'),
      infoOverlay:   this.shadowRoot.getElementById('info-overlay'),
    };
    this._el.wrap.style.touchAction = 'auto';
    this._bindEventsFront();
  }

  // ── Expert face render ───────────────────────────────────────────────
  _renderExpert() {
    // Chart colors follow the HA theme through CSS variables (classes .ch-* below),
    // never values guessed in JS.

    const rcthLW   = parseFloat(this._estate('number_rcth_lw')) || 2.0;
    const relaxVal = parseFloat(this._estate('number_relax'));
    const rcthHW = parseFloat(this._estate('number_rcth_hw')) || 1.2;
    // Current point uses the 4h-average wind (what the model interpolates RCth with);
    // falls back to the instantaneous wind if the average sensor is missing.
    const uwindNow = parseFloat(this._estate('sensor_uwind_avg'))
                  || parseFloat(this._estate('sensor_uwind')) || null;
    const rcthNow  = parseFloat(this._estate('sensor_rcth'))  || null;

    // Build SVG chart — width measured from actual card width
    const cardEl = this.shadowRoot.querySelector('ha-card') || this.shadowRoot.querySelector('.exp-inner');
    const measuredW = cardEl ? Math.floor(cardEl.getBoundingClientRect().width) - 20 : 260;
    const W = Math.max(200, measuredW); // fallback 260 if not yet laid out
    const H = 165;
    // Compact: axis titles are drawn inside the plot (x at the right end, y at the top),
    // so the bottom/left margins only hold the tick labels.
    const pad = { t: 8, r: 8, b: 16, l: 28 };
    const cW = W - pad.l - pad.r;
    const cH = H - pad.t - pad.b;

    // Data range
    const pairs = this._expertData || [];
    const allU  = [0, 10, 60, ...pairs.map(p => p.u)];
    const allRC = [rcthLW, rcthHW, ...pairs.map(p => p.rc)];
    if (uwindNow !== null) allU.push(uwindNow);
    if (rcthNow  !== null) allRC.push(rcthNow);

    const uMin = 0, uMax = Math.max(65, ...allU) * 1.05;
    const rcMin = 0, rcMax = Math.max(...allRC) * 1.15;

    const px = (u)  => pad.l + (u  - uMin)  / (uMax  - uMin)  * cW;
    const py = (rc) => pad.t + cH - (rc - rcMin) / (rcMax - rcMin) * cH;

    // Grid lines (horizontal) — max 5 labels
    let gridLines = '';
    const rcStepRaw = rcMax / 4;
    const rcMag = Math.pow(10, Math.floor(Math.log10(rcStepRaw)));
    const rcStep = Math.ceil(rcStepRaw / rcMag) * rcMag;
    for (let v = 0; v <= rcMax * 1.01; v = Math.round((v + rcStep) * 100) / 100) {
      const y = py(v);
      gridLines += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${W-pad.r}" y2="${y.toFixed(1)}" class="ch-grid"/>`;
      gridLines += `<text x="${(pad.l-4).toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="end" font-size="9" class="ch-text">${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)}</text>`;
    }

    // Grid lines (vertical) — step 10 km/h
    for (let u = 0; u <= uMax; u += 10) {
      const x = px(u);
      gridLines += `<line x1="${x.toFixed(1)}" y1="${pad.t}" x2="${x.toFixed(1)}" y2="${H-pad.b}" class="ch-grid"/>`;
      gridLines += `<text x="${x.toFixed(1)}" y="${(H-pad.b+14).toFixed(1)}" text-anchor="middle" font-size="9" class="ch-text">${u}</text>`;
    }

    // Reference curve as used by the integration (interpolate_for_wind, ADR-007):
    // flat at rcthLW below WIND_LOW (10 km/h), linear 10→60, flat at rcthHW above WIND_HIGH (60 km/h).
    const refPts = [[0, rcthLW], [10, rcthLW], [60, rcthHW], [uMax, rcthHW]]
      .map(([u, rc]) => `${px(u).toFixed(1)},${py(rc).toFixed(1)}`).join(' ');
    const regLine = `<polyline points="${refPts}" class="ch-ref"/>`;

    // Full scatter: filled dots = measured RCth (rcth_calculated), one per learning night.
    // Opacity fades with the age in days over the history window; latest gets a rim in the card background color.
    let dots = '';
    if (pairs.length > 0) {
      const fmt = new Intl.DateTimeFormat(this._getHaLang(), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      const nowMs = Date.now();
      const spanDays = this._config.history_days;
      dots = pairs.map((p, i) => {
        const isLast = i === pairs.length - 1;
        const ageDays = Math.max(0, (nowMs - p.t) / 86400000);
        const op = (0.9 - 0.7 * Math.min(1, ageDays / spanDays)).toFixed(2); // 0.9 today → 0.2 at window end
        return `<circle cx="${px(p.u).toFixed(1)}" cy="${py(p.rc).toFixed(1)}" r="${isLast ? 4.5 : 3.5}" class="ch-dot${isLast ? ' last' : ''}" opacity="${op}"><title>${this._tr('label_measured')} ${fmt.format(new Date(p.t))} — ${p.u.toFixed(1)} km/h → ${p.rc.toFixed(1)} h</title></circle>`;
      }).join('');
    }

    // Current MODEL point (hollow ring): interpolated RCth at the current 4h-average wind.
    // It lies on the reference curve, unlike measured points.
    let curDot = '';
    if (uwindNow !== null && rcthNow !== null) {
      curDot = `<circle cx="${px(uwindNow).toFixed(1)}" cy="${py(rcthNow).toFixed(1)}" r="5" class="ch-model"><title>${this._tr('label_model')} — ${uwindNow.toFixed(1)} km/h → ${rcthNow.toFixed(1)} h</title></circle>`;
    }

    // Axes labels
    const axisLabels = `
      <text x="${(W - pad.r - 2).toFixed(1)}" y="${(H - pad.b - 4).toFixed(1)}" text-anchor="end" font-size="9" font-weight="600" class="ch-title">Uwind (km/h)</text>
      <text x="${(pad.l + 4).toFixed(1)}" y="${(pad.t + 9).toFixed(1)}" text-anchor="start" font-size="9" font-weight="600" class="ch-title">RCth (h)</text>`;

    // Status
    const statusText = this._expertLoading
      ? `<text x="${W/2}" y="${H/2}" text-anchor="middle" font-size="11" class="ch-text">${this._tr('label_loading')}</text>`
      : (pairs.length === 0 && !this._expertLoading
        ? `<text x="${W/2}" y="${(H/2+10).toFixed(1)}" text-anchor="middle" font-size="10" class="ch-text">${this._tr('label_no_history')}</text>`
        : '');

    const chart = `
      <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block; overflow:visible; max-width:100%;">
        ${gridLines}
        <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H-pad.b}" class="ch-axis"/>
        <line x1="${pad.l}" y1="${H-pad.b}" x2="${W-pad.r}" y2="${H-pad.b}" class="ch-axis"/>
        ${regLine}
        ${dots}
        ${curDot}
        ${axisLabels}
        ${statusText}
      </svg>`;

    const nPts = pairs.length;

    // Read adaptive switch state
    const adaptiveOn = this._estate('switch_adaptive') === 'on';
    const relaxDisabled = !adaptiveOn;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; container-type: inline-size; }
        ha-card { display: block; }
        /* Same height as front face — fixed by card-inner matching front padding */
        .exp-inner {
          padding: 6px 10px 10px; position: relative;
          color: var(--primary-text-color);
          box-sizing: border-box;
        }
        .exp-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
        .exp-title { font-size: 0.75em; font-weight: 700; text-transform: uppercase; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }
        .exp-meta  { display: flex; gap: 8px; align-items: center; flex-shrink: 0; }
        .btn-expert { background: none; border: none; cursor: pointer; font-size: 1.4em; color: var(--primary-color); opacity: 0.9; padding: 2px; line-height: 1; }
        .btn-expert:hover { opacity: 1; }
        .btn-detail { background: none; border: none; cursor: pointer; font-size: 1.1em; opacity: 0.6; padding: 2px; line-height: 1; }
        .btn-detail:hover { opacity: 1; }
        /* Relaxation row — full width, no overflow */
        .relax-row { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; width: 100%; box-sizing: border-box; min-width: 0; }
        .relax-brain { background: none; border: none; cursor: pointer; font-size: 1.2em; padding: 0; line-height: 1; flex-shrink: 0; }
        .relax-slider { flex: 1; min-width: 0; accent-color: var(--primary-color); cursor: pointer; }
        .relax-slider:disabled { opacity: 0.3; cursor: default; }
        .relax-val { font-size: 0.85em; font-weight: 500; min-width: 2.2em; text-align: right; flex-shrink: 0; }
        .relax-val.dimmed { opacity: 0.35; }
        /* Chart — full width, no overflow */
        .chart-wrap { width: 100%; box-sizing: border-box; overflow: hidden; flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
        .chart-wrap svg { display: block; max-width: 100%; }
        .rcth-values { display: flex; gap: 8px; justify-content: center; margin-top: 4px; font-size: 0.7em; color: var(--secondary-text-color); flex-wrap: wrap; }
        .rcth-val { text-align: center; }
        .rcth-val strong { display: block; font-size: 1.25em; font-weight: 400; color: var(--primary-text-color); }
        .npts { font-size: 0.7em; opacity: 0.55; }
        /* Chart: HA theme variables only (readable in light and dark themes) */
        .ch-grid  { stroke: var(--divider-color); stroke-width: 1; }
        .ch-axis  { stroke: var(--secondary-text-color); stroke-width: 1; opacity: 0.5; }
        .ch-text  { fill: var(--secondary-text-color); }
        .ch-title { fill: var(--primary-text-color); }
        .ch-ref   { fill: none; stroke: var(--primary-color); stroke-width: 1.5; stroke-dasharray: 4,3; opacity: 0.8; }
        .ch-dot   { fill: var(--primary-color); stroke: none; }
        .ch-dot.last { stroke: var(--card-background-color, var(--ha-card-background, transparent)); stroke-width: 1; }
        .ch-model { fill: none; stroke: var(--primary-color); stroke-width: 2; opacity: 0.95; }
        .rcth-legend { text-align: center; font-size: 0.62em; color: var(--secondary-text-color); opacity: 0.8; margin-top: 2px; }
      </style>
      <ha-card style="${this._frontHeight ? 'height:'+this._frontHeight+'px;box-sizing:border-box;overflow:hidden;' : ''}"><div class="exp-inner" style="${this._frontHeight ? 'height:100%;box-sizing:border-box;display:flex;flex-direction:column;' : ''}">
        <div class="exp-header">
          <span class="exp-title">${this._displayName()} — RCth</span>
          <div class="exp-meta">
            <span class="npts" title="${this._config.history_days}d">${nPts > 0 ? nPts+'pt' : ''}</span>
            <button class="btn-detail" id="btn-detail" title="${this._tr('title_details')}">📊</button>
            <button class="btn-expert" id="btn-expert" title="${this._tr('title_back')}">⚙</button>
          </div>
        </div>
        <div class="relax-row">
          <button class="relax-brain" id="btn-adaptive" title="${this._tr('title_adaptive')}">${adaptiveOn ? '🧠' : '🧠'}</button>
          <input class="relax-slider" id="relax-slider" type="range" min="0" max="2" step="0.05"
            value="${isNaN(relaxVal) ? 1 : relaxVal.toFixed(2)}"
            ${relaxDisabled ? 'disabled' : ''}>
          <span class="relax-val${relaxDisabled ? ' dimmed' : ''}" id="relax-val">${isNaN(relaxVal) ? '—' : relaxVal.toFixed(2)}</span>
        </div>
        <div class="chart-wrap">${chart}</div>
        <div class="rcth-values">
          <div class="rcth-val"><strong>${rcthLW.toFixed(2)}</strong>U=10</div>
          <div class="rcth-val"><strong>${rcthHW.toFixed(2)}</strong>U=60</div>
          ${rcthNow !== null ? `<div class="rcth-val"><strong>${rcthNow.toFixed(2)}</strong>○ ${this._tr('label_current')}</div>` : ''}
        </div>
        <div class="rcth-legend">● ${this._tr('label_measured')} · ○ ${this._tr('label_model')} · ┄ U=10→60</div>
      </div></ha-card>`;

    this.shadowRoot.getElementById('btn-expert').addEventListener('click', () => this._toggleExpert());
    const btnDetail = this.shadowRoot.getElementById('btn-detail');
    if (btnDetail) btnDetail.addEventListener('click', () => {
      // Find the device_id matching this instance by looking for one of its entity_ids
      const targetEntityId = this._eid('sensor_state');
      let deviceId = null;
      if (this._hass.entities && this._hass.devices) {
        // hass.entities maps entity_id → {device_id, ...}
        const entityEntry = Object.values(this._hass.entities)
          .find(e => e.entity_id === targetEntityId);
        if (entityEntry) deviceId = entityEntry.device_id;
      }
      const url = deviceId
        ? `/config/devices/device/${deviceId}`
        : `/config/integrations/integration/smarthrt`;
      history.pushState(null, '', url);
      window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
    });

    // Adaptive switch toggle
    const btnAdaptive = this.shadowRoot.getElementById('btn-adaptive');
    if (btnAdaptive) {
      btnAdaptive.style.opacity = adaptiveOn ? '1' : '0.35';
      btnAdaptive.addEventListener('click', () => {
        this._hass.callService('switch', adaptiveOn ? 'turn_off' : 'turn_on', {
          entity_id: this._eid('switch_adaptive'),
        });
      });
    }

    const relaxSlider = this.shadowRoot.getElementById('relax-slider');
    const relaxValEl  = this.shadowRoot.getElementById('relax-val');
    if (relaxSlider && !relaxDisabled) {
      relaxSlider.addEventListener('input', () => {
        relaxValEl.textContent = parseFloat(relaxSlider.value).toFixed(2);
      });
      relaxSlider.addEventListener('change', () => {
        const v = parseFloat(relaxSlider.value);
        this._hass.callService('number', 'set_value', {
          entity_id: this._eid('number_relax'), value: v,
        });
      });
    }
  }

  // ── Front events ─────────────────────────────────────────────────────
  _bindEventsFront() {
    const r = this.shadowRoot;
    const fireMoreInfo = (key) => () => this.dispatchEvent(new CustomEvent('hass-more-info', {
      detail: { entityId: this._eid(key) }, bubbles: true, composed: true,
    }));
    r.getElementById('card-title').addEventListener('click',   fireMoreInfo('sensor_state'));
    r.getElementById('current-temp').addEventListener('click', fireMoreInfo('sensor_temp_int'));
    r.getElementById('mode-icon').addEventListener('click',    fireMoreInfo('sensor_state'));
    r.getElementById('mode-label').addEventListener('click',   fireMoreInfo('sensor_state'));
    r.getElementById('btn-lock').addEventListener('click',  () => this._toggleLock());
    r.getElementById('btn-plus').addEventListener('click',  () => this._adjustTemp( 0.5));
    r.getElementById('btn-minus').addEventListener('click', () => this._adjustTemp(-0.5));
    r.getElementById('block-stop').addEventListener('click', () =>
      this._openDialog(SMARTHRT_KEYS.dialog_stop, 'time_stop', this._el.valStop.textContent));
    r.getElementById('block-target').addEventListener('click', () =>
      this._openDialog(SMARTHRT_KEYS.dialog_target, 'time_target', this._el.valTarget.textContent));
    this._el.alarmToggle.addEventListener('click', () => {
      const link = this._alarmLink();
      if (!link.switchId) {
        // First press: the integration creates the "SmartHRT alarm <room>" link (enabled)
        // The service returns once the link entities exist; refresh the dialog then
        // (and again shortly after, when their states have reached the browser).
        this._el.alarmToggle.disabled = true;
        this._hass.callService('smarthrt_card', 'link_alarm', { target_entity: this._eid('time_target') })
          .finally(() => {
            this._el.alarmToggle.disabled = false;
            this._alarmLinkCache = null;
            this._syncAlarmDialog();
            setTimeout(() => { this._alarmLinkCache = null; this._syncAlarmDialog(); }, 800);
          });
        return;
      }
      this._hass.callService('switch', this._alarmFollowOn() ? 'turn_off' : 'turn_on', { entity_id: link.switchId });
    });
    this._el.alarmSource.addEventListener('change', (e) => {
      const link = this._alarmLink();
      if (link.selectId) this._hass.callService('select', 'select_option', { entity_id: link.selectId, option: e.target.value });
    });
    this._el.btnInfo.addEventListener('click', () => this._openInfo());
    r.getElementById('info-close').addEventListener('click', () => this._el.infoOverlay.classList.remove('open'));
    r.getElementById('info-dismiss').addEventListener('click', () => {
      const key = this._infoMode() === 'cleanup' ? SMARTHRT_CLEANUP_DISMISS_KEY : SMARTHRT_INFO_DISMISS_KEY;
      try { localStorage.setItem(key, '1'); } catch (e) { /* private mode */ }
      this._el.infoOverlay.classList.remove('open');
      this._update();
    });
    r.getElementById('dialog-cancel').addEventListener('click', () => this._closeDialog());
    r.getElementById('dialog-ok').addEventListener('click',     () => this._confirmDialog());
    r.getElementById('btn-expert').addEventListener('click',    () => this._toggleExpert());
    this._el.switchEl.addEventListener('change', (e) => {
      this._hass.callService('switch', e.target.checked ? 'turn_on' : 'turn_off', {
        entity_id: this._eid('switch_enabled'),
      });
    });
    this._el.wrap.addEventListener('mousedown',  (e) => { if (!this._locked) { e.preventDefault(); this._startDrag(e); } });
    this._el.wrap.addEventListener('touchstart', (e) => { if (!this._locked) this._startDrag(e); }, { passive: true });
    window.removeEventListener('mousemove', this._onMouseMove);
    window.removeEventListener('touchmove', this._onTouchMove);
    window.removeEventListener('mouseup',   this._onMouseUp);
    window.removeEventListener('touchend',  this._onTouchEnd);
    window.addEventListener('mousemove', this._onMouseMove);
    window.addEventListener('touchmove', this._onTouchMove, { passive: true });
    window.addEventListener('mouseup',   this._onMouseUp);
    window.addEventListener('touchend',  this._onTouchEnd);
  }

  _toggleLock() {
    this._locked = !this._locked;
    const wrap    = this._el.wrap;
    const btnPlus = this.shadowRoot.getElementById('btn-plus');
    const btnMinus= this.shadowRoot.getElementById('btn-minus');
    const btnLock = this.shadowRoot.getElementById('btn-lock');
    wrap.className = `thermo-wrap ${this._locked ? 'locked' : 'unlocked'}`;
    wrap.style.touchAction = this._locked ? 'auto' : 'none';
    btnPlus.disabled   = this._locked;
    btnMinus.disabled  = this._locked;
    btnPlus.className  = this._locked ? 'adj-btn' : 'adj-btn active';
    btnMinus.className = this._locked ? 'adj-btn' : 'adj-btn active';
    btnLock.textContent = this._locked ? '🔒' : '🔓';
    btnLock.className   = `lock-btn ${this._locked ? 'locked' : 'unlocked'}`;
    this._update();
  }

  _openDialog(title, key, currentVal) {
    this._dialogSuffix = key;
    this.shadowRoot.getElementById('dialog-title').textContent = title;
    this._el.dialogInput.value = (currentVal && currentVal !== '—') ? currentVal.trim() : '';
    this._el.dialogOverlay.classList.add('open');
    this._syncAlarmDialog();
  }
  _closeDialog()   { this._el.dialogOverlay.classList.remove('open'); this._dialogSuffix = null; }

  // ── ⓘ info: 'upgrade' = plugin without the integration → install SmartHRT Card 2;
  //            'cleanup' = integration installed but the old plugin still loaded → remove it.
  _infoMode() {
    if (this._config.show_upgrade_info) return 'upgrade';
    if (!this._alarmAvailable()) return this._config.alarm ? 'upgrade' : null;
    return smarthrtLegacyPluginPresent(this._hass) ? 'cleanup' : null;
  }
  _showUpgradeInfo() {
    const mode = this._infoMode();
    if (!mode) return false;
    if (this._config.show_upgrade_info) return true;
    const key = mode === 'cleanup' ? SMARTHRT_CLEANUP_DISMISS_KEY : SMARTHRT_INFO_DISMISS_KEY;
    try { return localStorage.getItem(key) !== '1'; } catch (e) { return true; }
  }
  _openInfo() {
    const r = this.shadowRoot;
    const set = (id, key) => { r.getElementById(id).textContent = this._tr(key); };
    const cleanup = this._infoMode() === 'cleanup';
    set('info-title', cleanup ? 'cleanup_title' : 'info_title');
    set('info-intro', cleanup ? 'cleanup_intro' : 'info_intro');
    set('info-dismiss', 'info_dismiss'); set('info-close', 'info_close'); set('info-link-github', 'info_link_github');
    const steps = cleanup
      ? [['cleanup_step1', SMARTHRT_LINK_PLUGIN, 'info_link_plugin'], ['cleanup_step2']]
      : [['info_step1', SMARTHRT_LINK_HACS, 'info_link_hacs'], ['info_step2', SMARTHRT_LINK_ADD, 'info_link_add'], ['info_step3']];
    const ol = r.getElementById('info-steps');
    ol.replaceChildren(...steps.map(([textKey, href, linkKey]) => {
      const li = document.createElement('li');
      li.append(this._tr(textKey));
      if (href) {
        const a = Object.assign(document.createElement('a'), { className: 'info-link', href, target: '_blank', rel: 'noopener', textContent: this._tr(linkKey) });
        li.append(document.createElement('br'), a);
      }
      return li;
    }));
    this._el.btnInfo.title = this._tr(cleanup ? 'title_cleanup' : 'title_info');
    this._el.infoOverlay.classList.add('open');
  }

  // ── Alarm option (smarthrt_card integration) ─────────────────────────
  /** Integration installed = its link_alarm service exists. */
  _alarmAvailable() { return !!this._hass?.services?.smarthrt_card?.link_alarm; }

  /**
   * Find this card's alarm link entities: the integration tags them with
   * `smarthrt_target_entity` = our time target entity (language independent).
   * Cached; rescanned when a cached entity disappears or none was found.
   */
  _alarmLink() {
    const states = this._hass?.states || {};
    const target = this._eid('time_target');
    const c = this._alarmLinkCache;
    const n = Object.keys(states).length;
    // Reuse the cache while the found entity still exists; when no link was found,
    // rescan as soon as entities are added (link just created by the ⏰ button).
    if (c && c.target === target && (c.switchId ? !!states[c.switchId] : c.n === n)) return c;
    let switchId = null, selectId = null;
    for (const [id, st] of Object.entries(states)) {
      if (st.attributes?.smarthrt_target_entity !== target) continue;
      if (id.startsWith('switch.')) switchId = id;
      else if (id.startsWith('select.')) selectId = id;
    }
    this._alarmLinkCache = { target, switchId, selectId, n };
    return this._alarmLinkCache;
  }
  _alarmFollowOn() {
    const { switchId } = this._alarmLink();
    return !!switchId && this._hass.states[switchId]?.state === 'on';
  }

  /** Show/refresh the ⏰ row of the target dialog; hidden without the integration. */
  _syncAlarmDialog() {
    const el = this._el;
    if (!el?.dialogAlarm) return;
    const show = this._dialogSuffix === 'time_target' && this._config.alarm && this._alarmAvailable();
    el.dialogAlarm.hidden = !show;
    el.dialogInput.disabled = show && this._alarmFollowOn();
    if (!show) return;
    const on = this._alarmFollowOn();
    el.alarmToggle.classList.toggle('on', on);
    el.alarmToggle.textContent = `⏰ ${this._tr('label_alarm')}`;
    el.alarmToggle.title = this._tr('title_alarm');
    el.alarmSource.title = this._tr('label_alarm_source');
    const { selectId } = this._alarmLink();
    const sel = selectId ? this._hass.states[selectId] : null;
    const opts = sel?.attributes?.options || [];
    const cur = sel?.state;
    const fn = (id) => id === 'none' ? this._tr('label_alarm_none')
      : (this._hass.states[id]?.attributes?.friendly_name || id);
    const sig = JSON.stringify([opts, cur, this._activeLang]);
    if (el.alarmSource.dataset.sig !== sig) { // rebuild only when needed (keeps focus)
      el.alarmSource.dataset.sig = sig;
      el.alarmSource.innerHTML = opts.map((o) =>
        `<option value="${o}"${o === cur ? ' selected' : ''}>${fn(o)}</option>`).join('');
    }
    el.alarmSource.hidden = !on || !sel;
    // While following, show the live target hour (set by the integration)
    if (on) el.dialogInput.value = (this._estate('time_target') || '').slice(0, 5);
  }

  _confirmDialog() {
    const val = this._el.dialogInput.value;
    if (this._dialogSuffix === 'time_target' && this._config.alarm && this._alarmAvailable() && this._alarmFollowOn()) {
      this._closeDialog(); // target driven by the alarm: nothing to write
      return;
    }
    if (val && this._dialogSuffix) {
      this._hass.callService('time', 'set_value', {
        entity_id: this._eid(this._dialogSuffix), time: val,
      });
    }
    this._closeDialog();
  }

  _startDrag(e) { this._dragging = true; this._onDrag(e); }
  _endDrag()    { this._dragging = false; }
  _onDrag(e) {
    if (!this._dragging || this._locked) return;
    const { left, top, width, height } = this._el.wrap.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    let ang = Math.atan2(pt.clientY-(top+height/2), pt.clientX-(left+width/2)) * 180/Math.PI + 90;
    if (ang > 180) ang -= 360;
    if (ang < -180) ang += 360;
    if (ang < -135 || ang > 135) return;
    const { min_temp:mn, max_temp:mx } = this._config;
    this._setTemp(Math.round((mn + ((ang+135)/270)*(mx-mn)) * 2) / 2);
  }

  _setTemp(value) {
    this._hass.callService('number', 'set_value', { entity_id: this._eid('number_setpoint'), value });
  }
  _adjustTemp(delta) {
    const cur = parseFloat(this._estate('number_setpoint'));
    const { min_temp:mn, max_temp:mx } = this._config;
    if (!isNaN(cur)) this._setTemp(Math.max(mn, Math.min(mx, cur+delta)));
  }

  _update() {
    if (!this._hass) return;
    if (this._expertMode) { this._renderExpert(); return; }
    if (!this._el) return;

    this._el.cardTitle.textContent = this._displayName();

    const switchState = this._estate('switch_enabled');
    const isOn = (switchState !== 'off');
    this._el.switchEl.checked = isOn;

    const mode = this._modeInfo(this._estate('sensor_state'));
    this._el.modeIcon.textContent  = mode.icon;
    this._el.modeLabel.textContent = mode.label;

    const tsp = parseFloat(this._estate('number_setpoint'));
    this._el.tspVal.textContent = isNaN(tsp) ? '—' : tsp.toFixed(1);

    const dimColor = 'rgba(128,128,128,0.45)';
    this._el.modeIcon.style.color   = isOn ? mode.color : dimColor;
    this._el.modeLabel.style.color  = isOn ? mode.color : dimColor;
    this._el.tspVal.style.color     = isOn ? ''          : dimColor;
    this._el.tspUnit.style.color    = isOn ? 'var(--secondary-text-color)' : dimColor;

    this._el.blockStop.classList.toggle('dimmed',   !isOn);
    this._el.blockTarget.classList.toggle('dimmed', !isOn);

    const cur  = parseFloat(this._estate('sensor_temp_int'));
    const unit = this._eattr('sensor_temp_int', 'unit_of_measurement') || '°C';
    this._el.tspUnit.textContent = unit;
    this._el.curTemp.textContent = isNaN(cur) ? '' : `🌡 ${cur.toFixed(1)}${unit}`;

    const relay = this._estate('sensor_relay');
    this._el.valRelay.textContent = (relay && relay !== 'unknown' && relay !== 'unavailable')
      ? this._datetimeToLocalHHMM(relay) : '—';

    // Next event countdown, from SmartHRT timestamp sensors: during the day the next
    // event is the heating stop, at night the recovery start. (SmartHRT's own
    // time_to_recovery stays at 0 all day: the next recovery is only computed at stop.)
    const nowMs = Date.now();
    const future = (key) => {
      const raw = this._estate(key);
      const t = raw ? new Date(raw).getTime() : NaN;
      return !isNaN(t) && t > nowMs ? t : null;
    };
    const tRelay = future('sensor_relay');
    const tStop  = future('sensor_stop');
    let next = null;
    if (tRelay && (!tStop || tRelay <= tStop)) next = { t: tRelay, label: this._tr('label_time_to') };
    else if (tStop) next = { t: tStop, label: this._tr('label_time_to_stop') };
    if (next) {
      const mins = Math.round((next.t - nowMs) / 60000);
      const h = Math.floor(mins / 60), m = mins % 60;
      const timeVal = h > 0 ? `${h}h${m > 0 ? String(m).padStart(2, '0') : ''}` : `${m}min`;
      this._el.timeTo.innerHTML =
        `<span style="font-size:0.75em;opacity:0.7;display:block">${next.label}</span>`
        + `<span style="font-size:1.1em;font-weight:500">${timeVal}</span>`;
    } else {
      this._el.timeTo.textContent = '';
    }

    const stop   = this._estate('time_stop');
    const target = this._estate('time_target');
    this._el.valStop.textContent   = stop   ? stop.slice(0,5)   : '—';
    this._el.valTarget.textContent = target ? target.slice(0,5) : '—';
    // ⏰ instead of 🎯 when the target hour follows the phone alarm
    const following = this._config.alarm && this._alarmAvailable() && this._alarmFollowOn();
    this._el.btnInfo.hidden = !this._showUpgradeInfo();
    this._el.targetEmoji.textContent = following ? '⏰' : '🎯';
    this._el.targetEmoji.style.filter = (following && isOn) ? 'none' : ''; // colored when active
    this._el.blockTarget.title = following ? this._tr('title_alarm') : '';
    if (this._el.dialogOverlay.classList.contains('open')) this._syncAlarmDialog();

    this._drawArc(tsp, cur, isOn);
  }

  _drawArc(tsp, curTemp, isOn = true) {
    const svg = this._el?.svg || this.shadowRoot.getElementById('thermo-svg');
    const cx = 100, cy = 100, r = 85, p = this._svgId; // unique per card instance (SVG ids)
    const svgNS = 'http://www.w3.org/2000/svg';
    const mn = this._config.min_temp, mx = this._config.max_temp;
    const arcColor = !isOn ? 'rgba(128,128,128,0.2)' : (isNaN(tsp) ? '#546e7a' : tempToColor(tsp));
    const rimColor = isNaN(curTemp) ? '#546e7a' : tempToColor(curTemp);
    const dark = this._isDark();

    if (!this._svgReady) {
      this._svgReady = true;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const defs = document.createElementNS(svgNS, 'defs');

      const grad = document.createElementNS(svgNS, 'radialGradient');
      grad.setAttribute('id', `tg_${p}`);
      grad.setAttribute('cx', '50%'); grad.setAttribute('cy', '50%'); grad.setAttribute('r', '50%');
      [['0%','0'],['70%','0'],['100%','0.5']].forEach(([offset, opacity]) => {
        const s = document.createElementNS(svgNS, 'stop');
        s.setAttribute('offset', offset);
        s.setAttribute('stop-color', rimColor);
        s.setAttribute('stop-opacity', opacity);
        grad.appendChild(s);
      });
      defs.appendChild(grad);

      const fKnob = document.createElementNS(svgNS, 'filter');
      fKnob.setAttribute('id', `fk_${p}`);
      fKnob.setAttribute('x','-80%'); fKnob.setAttribute('y','-80%');
      fKnob.setAttribute('width','260%'); fKnob.setAttribute('height','260%');
      fKnob.innerHTML = `<feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="${dark?'rgba(0,0,0,0.7)':'rgba(0,0,0,0.4)'}"/>`;
      defs.appendChild(fKnob);

      const fArc = document.createElementNS(svgNS, 'filter');
      fArc.setAttribute('id', `fa_${p}`);
      fArc.setAttribute('x','-10%'); fArc.setAttribute('y','-10%');
      fArc.setAttribute('width','120%'); fArc.setAttribute('height','120%');
      fArc.innerHTML = `<feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-color="${dark?'rgba(0,0,0,0.6)':'rgba(0,0,0,0.3)'}"/>`;
      defs.appendChild(fArc);

      const clip = document.createElementNS(svgNS, 'clipPath');
      clip.setAttribute('id', `dc_${p}`);
      const cc = document.createElementNS(svgNS, 'circle');
      cc.setAttribute('cx', cx); cc.setAttribute('cy', cy); cc.setAttribute('r', '75');
      clip.appendChild(cc);
      defs.appendChild(clip);
      svg.appendChild(defs);

      const base = document.createElementNS(svgNS, 'circle');
      base.setAttribute('cx', cx); base.setAttribute('cy', cy); base.setAttribute('r', '75');
      base.setAttribute('fill', dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)');
      base.setAttribute('stroke', dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)');
      base.setAttribute('stroke-width', '0.75');
      svg.appendChild(base);

      const gradCircle = document.createElementNS(svgNS, 'circle');
      gradCircle.setAttribute('cx', cx); gradCircle.setAttribute('cy', cy); gradCircle.setAttribute('r', '75');
      gradCircle.setAttribute('fill', `url(#tg_${p})`);
      svg.appendChild(gradCircle);

      [{ dy:6,sw:4,op:dark?0.45:0.18 },{ dy:7,sw:6,op:dark?0.25:0.10 },{ dy:8,sw:9,op:dark?0.12:0.05 }]
        .forEach(({ dy, sw, op }) => {
          const c = document.createElementNS(svgNS, 'circle');
          c.setAttribute('cx', cx); c.setAttribute('cy', String(cy+dy)); c.setAttribute('r', String(75+dy));
          c.setAttribute('fill','none'); c.setAttribute('stroke', `rgba(0,0,0,${op})`);
          c.setAttribute('stroke-width', String(sw)); c.setAttribute('clip-path', `url(#dc_${p})`);
          svg.appendChild(c);
        });

      const tickGroup = document.createElementNS(svgNS, 'g');
      let ticks = '';
      for (let i = 0; i <= 30; i++) {
        const ang = -135 + (i/30)*270, major = i%5 === 0;
        const p1 = this._polarToXY(cx, cy, r+2, ang);
        const p2 = this._polarToXY(cx, cy, r+(major?12:7), ang);
        ticks += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="${major?'tick-major':'tick'}"/>`;
      }
      tickGroup.innerHTML = ticks;
      svg.appendChild(tickGroup);

      const track = document.createElementNS(svgNS, 'path');
      track.setAttribute('d', this._arc(cx, cy, r, -135, 135));
      track.setAttribute('stroke', 'rgba(128,128,128,0.15)');
      track.setAttribute('stroke-width', '5');
      track.setAttribute('fill', 'none');
      track.setAttribute('stroke-linecap', 'round');
      svg.appendChild(track);

      const fg = document.createElementNS(svgNS, 'g');
      fg.setAttribute('id', `svg-fg_${p}`);
      svg.appendChild(fg);
    }

    const gradEl = svg.querySelector(`#tg_${p}`);
    if (gradEl) gradEl.querySelectorAll('stop').forEach(s => s.setAttribute('stop-color', rimColor));

    const fgEl = svg.querySelector(`#svg-fg_${p}`);
    if (fgEl) {
      let activePath = '', knob = '';
      if (!isNaN(tsp)) {
        const a = this._tempToAngle(tsp, mn, mx);
        activePath = `<path d="${this._arc(cx,cy,r,-135,a)}" stroke="${arcColor}" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#fa_${p})"/>`;
        const kp = this._polarToXY(cx, cy, r, a);
        knob = `<circle cx="${kp.x}" cy="${kp.y}" r="6" fill="${arcColor}" stroke="white" stroke-width="2" filter="url(#fk_${p})"/>`;
      }
      fgEl.innerHTML = activePath + knob;
    }
  }

  get subscribedEntities() {
    if (!this._config) return [];
    return SMARTHRT_ENTITY_SUFFIX_KEYS.map((k) => this._eid(k));
  }

  static getConfigElement() { return document.createElement('smarthrt-card-editor'); }

  /** Card picker default: the first SmartHRT device found. */
  static getStubConfig(hass) {
    const e = Object.values(hass?.entities || {}).find((x) => x.platform === 'smarthrt' && x.device_id);
    return e ? { device_id: e.device_id } : { prefix: '' };
  }
  getCardSize() { return 4; }
}

// ── Visual editor (Lovelace card editor, built on HA's <ha-form>) ─────
const SMARTHRT_EDITOR_DEFAULTS = { min_temp: 13, max_temp: 26, history_days: 10, alarm: true };

class SmartHRTCardEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._render(); }
  set hass(hass) { this._hass = hass; this._render(); }

  _schema() {
    const num = (min, max, step, unit) => ({ number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } });
    return [
      { name: 'device_id', required: true, selector: { device: { integration: 'smarthrt' } } },
      { name: 'name', selector: { text: {} } },
      { type: 'grid', name: '', schema: [
        { name: 'min_temp', selector: num(5, 30, 0.5, '°C') },
        { name: 'max_temp', selector: num(10, 35, 0.5, '°C') },
      ] },
      { name: 'history_days', selector: num(1, 60, 1) },
      { name: 'alarm', selector: { boolean: {} } },
    ];
  }

  /** Legacy YAML (prefix) → SmartHRT device, so the editor shows the right instance. */
  _deviceFromPrefix(prefix) {
    if (!prefix) return undefined;
    const e = Object.values(this._hass?.entities || {})
      .find((x) => x.platform === 'smarthrt' && x.entity_id.split('.')[1].startsWith(`${prefix}_`));
    return e?.device_id;
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (s) => SMARTHRT_KEYS[`editor_${s.name}`] ?? SMARTHRT_EN_FALLBACK[`editor_${s.name}`] ?? s.name;
      this._form.addEventListener('value-changed', (ev) => this._changed(ev));
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = {
      ...SMARTHRT_EDITOR_DEFAULTS,
      ...this._config,
      device_id: this._config.device_id || this._deviceFromPrefix(this._config.prefix),
    };
  }

  _changed(ev) {
    ev.stopPropagation();
    const cfg = { ...this._config, ...ev.detail.value };
    if (cfg.device_id) delete cfg.prefix; // the device replaces the legacy prefix
    if (!cfg.name) delete cfg.name;
    for (const [k, v] of Object.entries(SMARTHRT_EDITOR_DEFAULTS)) if (cfg[k] === v) delete cfg[k]; // short YAML
    this._config = cfg;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}

// Guard: the module may be loaded twice (integration + an old Lovelace resource):
// define and register in the card picker only once.
if (!customElements.get('smarthrt-card')) {
  customElements.define('smarthrt-card', SmartHRTCard);
  customElements.define('smarthrt-card-editor', SmartHRTCardEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'smarthrt-card', name: 'SmartHRT Card', description: 'SmartHRT thermostat and heating recovery', preview: true, documentationURL: 'https://github.com/ebozonne/smartHRT-card2' });
}
