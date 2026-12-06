import { STYLES } from './styles.js';
import {
    loadState,
    saveState,
    loadPresets,
    savePreset,
    deletePreset,
    loadBakeLog,
    addBakeLogEntry,
    deleteBakeLogEntry,
    loadCheckedSteps,
    saveCheckedSteps
} from './storage.js';
import {
    buildElementsMap,
    syncControlsFromState,
    renderFlourBlendOptions,
    renderLexicon,
    renderPresets,
    renderBakeLog,
    renderTimerBar,
    buildCopySummaryText,
    renderApp
} from './ui.js';
import { downloadICS } from './ics.js';
import { createTimerController, createWakeLockController } from './timers.js';

// Register Service Worker using relative path (compatible with GitHub Pages subpaths)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}

function getDefaultLocalDateTime() {
    const now = new Date();
    now.setMinutes(Math.ceil(now.getMinutes() / 15) * 15, 0, 0);
    const tzOffset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - tzOffset).toISOString().slice(0, 16);
}

document.addEventListener('DOMContentLoaded', () => {
    const el = buildElementsMap();
    let state = loadState();
    let presets = loadPresets();
    let bakeLog = loadBakeLog();
    let checkedSteps = loadCheckedSteps();
    let latestOutput = null;

    if (!el.startTime.value) {
        el.startTime.value = getDefaultLocalDateTime();
    }

    const timerCtrl = createTimerController(
        (timerState) => renderTimerBar(el, timerState, state.lang),
        (doneState) => {
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Pane Perfetto', {
                    body: `${state.lang === 'en' ? 'Step complete:' : 'Fase completata:'} ${doneState.label}`
                });
            }
        }
    );

    const wakeCtrl = createWakeLockController(({ active }) => {
        el.btnWakeLock.classList.toggle('active', active);
        el.btnWakeLock.setAttribute('aria-pressed', String(active));
    });
    if (wakeCtrl.isSupported()) {
        el.btnWakeLock.classList.remove('hidden');
    }

    function refreshAll(repopulateSelect = false) {
        if (repopulateSelect) {
            renderFlourBlendOptions(el, state);
            renderLexicon(el, state.lang);
            renderPresets(el, presets, state.lang);
            renderBakeLog(el, bakeLog, state.lang);
        }
        syncControlsFromState(el, state);
        latestOutput = renderApp(el, state, checkedSteps);
        renderTimerBar(el, timerCtrl.getState(), state.lang);
        saveState(state);
    }

    function applyStylePreset(styleKey) {
        const s = STYLES[styleKey];
        if (!s) return;
        state = {
            ...state,
            style: styleKey,
            flourPerUnit: s.flourPerUnit,
            units: s.units,
            hydration: s.hydration,
            saltPct: s.saltPct,
            oilPct: s.oilPct,
            ambientHrs: s.ambientHrs,
            coldHrs: s.coldHrs
        };
        checkedSteps = [];
        saveCheckedSteps(checkedSteps);
        refreshAll();
    }

    // Style cards & reset
    el.styleCards.forEach((btn) => {
        btn.addEventListener('click', () => applyStylePreset(btn.dataset.style));
    });
    el.btnResetStyle.addEventListener('click', () => applyStylePreset(state.style));

    // Preferment / Sourdough selection
    el.prefBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const nextPref = btn.dataset.pref;
            state.preferment = nextPref;
            if (nextPref === 'biga') {
                state.prefermentTempF = 64;
                state.prefermentHrs = 16;
            } else if (nextPref === 'poolish') {
                state.prefermentTempF = 72;
                state.prefermentHrs = 12;
            }
            refreshAll();
        });
    });

    // Range Sliders
    const bindRange = (inputEl, key) => {
        inputEl.addEventListener('input', (e) => {
            state[key] = Number(e.target.value);
            refreshAll();
        });
    };
    bindRange(el.flourRange, 'flourPerUnit');
    bindRange(el.loafRange, 'units');
    bindRange(el.hydrationRange, 'hydration');
    bindRange(el.saltRange, 'saltPct');
    bindRange(el.oilRange, 'oilPct');
    bindRange(el.secondaryFlourPctRange, 'secondaryFlourPct');
    bindRange(el.prefPctRange, 'prefermentPct');
    bindRange(el.prefTempRange, 'prefermentTempF');
    bindRange(el.prefHrsRange, 'prefermentHrs');
    bindRange(el.starterPctRange, 'starterPct');
    bindRange(el.timeRange, 'ambientHrs');
    bindRange(el.coldRange, 'coldHrs');
    bindRange(el.tempRange, 'tempF');
    bindRange(el.ddtTargetRange, 'ddtTargetF');
    bindRange(el.flourTempRange, 'flourTempF');

    // Mobile +/- Stepper Buttons
    document.querySelectorAll('[data-step-target]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.stepTarget);
            if (!target) return;
            const delta = Number(btn.dataset.step);
            const min = Number(target.min);
            const max = Number(target.max);
            const next = Math.min(max, Math.max(min, +(Number(target.value) + delta).toFixed(2)));
            target.value = next;
            target.dispatchEvent(new Event('input', { bubbles: true }));
        });
    });

    // Flour blend & yeast & mixing method
    el.secondaryFlourSelect.addEventListener('change', (e) => {
        state.secondaryFlourType = e.target.value;
        if (state.secondaryFlourType !== 'none' && state.secondaryFlourPct === 0) {
            state.secondaryFlourPct = 20;
        }
        refreshAll();
    });
    el.yeastTypeSelect.addEventListener('change', (e) => {
        state.yeastType = e.target.value;
        refreshAll();
    });
    el.mixingMethodSelect.addEventListener('change', (e) => {
        state.mixingMethod = e.target.value;
        refreshAll();
    });
    el.ddtEnabledToggle.addEventListener('change', (e) => {
        state.ddtEnabled = e.target.checked;
        refreshAll();
    });

    // Sourdough hydration toggle
    el.btnStarter50.addEventListener('click', () => {
        state.starterHydration = 50;
        refreshAll();
    });
    el.btnStarter100.addEventListener('click', () => {
        state.starterHydration = 100;
        refreshAll();
    });

    // Start / Target Bake time controls
    el.startTime.addEventListener('change', () => refreshAll());
    el.btnToggleScheduleMode.addEventListener('click', () => {
        state.scheduleMode = state.scheduleMode === 'start' ? 'end' : 'start';
        refreshAll();
    });

    // Language & Temp Unit Toggles
    el.btnIt.addEventListener('click', () => {
        state.lang = 'it';
        refreshAll(true);
    });
    el.btnEn.addEventListener('click', () => {
        state.lang = 'en';
        refreshAll(true);
    });
    el.btnTempF.addEventListener('click', () => {
        state.tempUnit = 'F';
        refreshAll();
    });
    el.btnTempC.addEventListener('click', () => {
        state.tempUnit = 'C';
        refreshAll();
    });

    // Copy Recipe with safe fallback
    el.btnCopyRecipe.addEventListener('click', async () => {
        if (!latestOutput) return;
        const summary = buildCopySummaryText(state, latestOutput.recipe, latestOutput.schedule);
        let copied = false;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(summary);
                copied = true;
            }
        } catch {
            copied = false;
        }
        if (!copied) {
            const ta = document.createElement('textarea');
            ta.value = summary;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
                copied = document.execCommand('copy');
            } catch {
                copied = false;
            }
            document.body.removeChild(ta);
        }
        const orig = el.btnCopyRecipe.innerHTML;
        el.btnCopyRecipe.innerHTML = copied
            ? `<span>✅</span><span>${state.lang === 'en' ? 'Copied!' : 'Copiato!'}</span>`
            : `<span>⚠️</span><span>${state.lang === 'en' ? 'Copy failed' : 'Errore'}</span>`;
        setTimeout(() => { el.btnCopyRecipe.innerHTML = orig; }, 1800);
    });

    // Export .ics, Print, Wake Lock
    el.btnExportICS.addEventListener('click', () => {
        if (latestOutput) downloadICS(latestOutput.schedule, state, latestOutput.recipe);
    });
    el.btnPrint.addEventListener('click', () => window.print());
    el.btnWakeLock.addEventListener('click', () => wakeCtrl.toggle());

    // Timeline Checkboxes & Timers (event delegation)
    el.scheduleContainer.addEventListener('change', (e) => {
        const chk = e.target.closest('[data-step-check]');
        if (!chk) return;
        const id = chk.dataset.stepCheck;
        if (chk.checked && !checkedSteps.includes(id)) {
            checkedSteps.push(id);
        } else if (!chk.checked) {
            checkedSteps = checkedSteps.filter((x) => x !== id);
        }
        saveCheckedSteps(checkedSteps);
        refreshAll();
    });

    el.scheduleContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-timer-step]');
        if (!btn) return;
        timerCtrl.start(
            btn.dataset.timerStep,
            btn.dataset.timerLabel,
            Number(btn.dataset.timerMin)
        );
    });

    el.btnResetProgress.addEventListener('click', () => {
        checkedSteps = [];
        saveCheckedSteps(checkedSteps);
        refreshAll();
    });

    // Floating Timer Bar Controls
    el.btnTimerPause.addEventListener('click', () => timerCtrl.togglePause());
    el.btnTimerReset.addEventListener('click', () => timerCtrl.reset());
    el.btnTimerDismiss.addEventListener('click', () => timerCtrl.dismiss());

    // Presets
    el.btnSavePreset.addEventListener('click', () => {
        const name = el.presetNameInput.value.trim();
        if (!name) return;
        presets = savePreset(name, state);
        el.presetNameInput.value = '';
        renderPresets(el, presets, state.lang);
    });

    el.presetChips.addEventListener('click', (e) => {
        const loadBtn = e.target.closest('[data-preset-load]');
        if (loadBtn) {
            const found = presets.find((p) => p.id === loadBtn.dataset.presetLoad);
            if (found) {
                state = { ...state, ...found.state };
                checkedSteps = [];
                saveCheckedSteps(checkedSteps);
                refreshAll(true);
            }
            return;
        }
        const delBtn = e.target.closest('[data-preset-del]');
        if (delBtn) {
            presets = deletePreset(delBtn.dataset.presetDel);
            renderPresets(el, presets, state.lang);
        }
    });

    // Bake Log
    el.bakeLogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!latestOutput) return;
        const s = STYLES[state.style] || STYLES.classico;
        bakeLog = addBakeLogEntry({
            style: state.style,
            styleName: state.lang === 'en' ? s.shortNameEn : s.shortNameIt,
            hydration: state.hydration,
            preferment: state.preferment,
            totalMass: latestOutput.recipe.totalMass,
            rating: Number(el.logRating.value),
            notes: el.logNotesInput.value
        });
        el.logNotesInput.value = '';
        renderBakeLog(el, bakeLog, state.lang);
    });

    el.bakeLogList.addEventListener('click', (e) => {
        const delBtn = e.target.closest('[data-log-del]');
        if (!delBtn) return;
        bakeLog = deleteBakeLogEntry(delBtn.dataset.logDel);
        renderBakeLog(el, bakeLog, state.lang);
    });

    // Boot!
    refreshAll(true);
});
