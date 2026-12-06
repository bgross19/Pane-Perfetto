import { DEFAULT_STATE, STYLES } from './styles.js';

const KEYS = {
    state: 'panePerfettoV5_state',
    legacyV4: 'panePerfettoV4',
    presets: 'panePerfettoV5_presets',
    log: 'panePerfettoV5_log',
    checked: 'panePerfettoV5_checked'
};

function safeReadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function safeWriteJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore storage quota or private browsing errors
    }
}

export function loadState() {
    const savedV5 = safeReadJSON(KEYS.state, null);
    if (savedV5 && typeof savedV5 === 'object') {
        const validStyle = STYLES[savedV5.style] ? savedV5.style : DEFAULT_STATE.style;
        return { ...DEFAULT_STATE, ...savedV5, style: validStyle };
    }

    // Migrate legacy v4 state if present
    const savedV4 = safeReadJSON(KEYS.legacyV4, null);
    if (savedV4 && typeof savedV4 === 'object') {
        const validStyle = STYLES[savedV4.style] ? savedV4.style : DEFAULT_STATE.style;
        const migrated = { ...DEFAULT_STATE, ...savedV4, style: validStyle };
        saveState(migrated);
        return migrated;
    }

    return { ...DEFAULT_STATE };
}

export function saveState(state) {
    safeWriteJSON(KEYS.state, state);
}

export function loadPresets() {
    const list = safeReadJSON(KEYS.presets, []);
    return Array.isArray(list) ? list : [];
}

export function savePreset(name, state) {
    const trimmed = String(name || '').trim();
    if (!trimmed) return loadPresets();
    const presets = loadPresets();
    const entry = {
        id: `preset-${Date.now()}`,
        name: trimmed,
        savedAt: new Date().toISOString(),
        state: { ...state }
    };
    const next = [entry, ...presets.filter(p => p.name.toLowerCase() !== trimmed.toLowerCase())].slice(0, 12);
    safeWriteJSON(KEYS.presets, next);
    return next;
}

export function deletePreset(id) {
    const next = loadPresets().filter(p => p.id !== id);
    safeWriteJSON(KEYS.presets, next);
    return next;
}

export function loadBakeLog() {
    const list = safeReadJSON(KEYS.log, []);
    return Array.isArray(list) ? list : [];
}

export function addBakeLogEntry(entry) {
    const log = loadBakeLog();
    const item = {
        id: `bake-${Date.now()}`,
        createdAt: new Date().toISOString(),
        style: entry.style,
        styleName: entry.styleName,
        hydration: entry.hydration,
        preferment: entry.preferment,
        totalMass: entry.totalMass,
        rating: Math.min(5, Math.max(1, Number(entry.rating) || 5)),
        notes: String(entry.notes || '').trim()
    };
    const next = [item, ...log].slice(0, 25);
    safeWriteJSON(KEYS.log, next);
    return next;
}

export function deleteBakeLogEntry(id) {
    const next = loadBakeLog().filter(b => b.id !== id);
    safeWriteJSON(KEYS.log, next);
    return next;
}

export function loadCheckedSteps() {
    const arr = safeReadJSON(KEYS.checked, []);
    return Array.isArray(arr) ? arr : [];
}

export function saveCheckedSteps(stepIds) {
    safeWriteJSON(KEYS.checked, Array.isArray(stepIds) ? stepIds : []);
}
