import {
    STYLES,
    FLOUR_BLEND_TYPES,
    formatTemp,
    formatTempShort
} from './styles.js';
import { calculateRecipe } from './calculator.js';
import { generateSchedule } from './schedule.js';
import { LEXICON } from './lexicon.js';
import { formatCountdown } from './timers.js';

export function buildElementsMap() {
    return {
        body: document.body,
        btnIt: document.getElementById('btnIt'),
        btnEn: document.getElementById('btnEn'),
        btnTempF: document.getElementById('btnTempF'),
        btnTempC: document.getElementById('btnTempC'),
        btnCopyRecipe: document.getElementById('btnCopyRecipe'),
        btnExportICS: document.getElementById('btnExportICS'),
        btnPrint: document.getElementById('btnPrint'),
        btnWakeLock: document.getElementById('btnWakeLock'),
        btnResetStyle: document.getElementById('btnResetStyle'),
        styleCards: document.querySelectorAll('.style-card'),
        prefBtns: document.querySelectorAll('.pref-btn'),
        styleBannerTitle: document.getElementById('styleBannerTitle'),
        styleBannerDesc: document.getElementById('styleBannerDesc'),
        badgeFlourRec: document.getElementById('badgeFlourRec'),
        badgeBakeTemp: document.getElementById('badgeBakeTemp'),
        warningsStack: document.getElementById('warningsStack'),
        presetNameInput: document.getElementById('presetNameInput'),
        btnSavePreset: document.getElementById('btnSavePreset'),
        presetChips: document.getElementById('presetChips'),
        lblFlourUnit: document.getElementById('lblFlourUnit'),
        lblUnitsCount: document.getElementById('lblUnitsCount'),
        flourRange: document.getElementById('flourRange'),
        flourValue: document.getElementById('flourValue'),
        loafRange: document.getElementById('loafRange'),
        loafValue: document.getElementById('loafValue'),
        hydrationRange: document.getElementById('hydrationRange'),
        hydrationValue: document.getElementById('hydrationValue'),
        saltRange: document.getElementById('saltRange'),
        saltValue: document.getElementById('saltValue'),
        oilRange: document.getElementById('oilRange'),
        oilValue: document.getElementById('oilValue'),
        secondaryFlourSelect: document.getElementById('secondaryFlourSelect'),
        secondaryFlourPctWrap: document.getElementById('secondaryFlourPctWrap'),
        secondaryFlourPctRange: document.getElementById('secondaryFlourPctRange'),
        secondaryFlourPctValue: document.getElementById('secondaryFlourPctValue'),
        blendNote: document.getElementById('blendNote'),
        prefermentControls: document.getElementById('prefermentControls'),
        prefPctRange: document.getElementById('prefPctRange'),
        prefPctValue: document.getElementById('prefPctValue'),
        prefTempRange: document.getElementById('prefTempRange'),
        prefTempValue: document.getElementById('prefTempValue'),
        prefHrsRange: document.getElementById('prefHrsRange'),
        prefHrsValue: document.getElementById('prefHrsValue'),
        sourdoughControls: document.getElementById('sourdoughControls'),
        btnStarter50: document.getElementById('btnStarter50'),
        btnStarter100: document.getElementById('btnStarter100'),
        starterPctRange: document.getElementById('starterPctRange'),
        starterPctValue: document.getElementById('starterPctValue'),
        sourdoughEstNote: document.getElementById('sourdoughEstNote'),
        timeRange: document.getElementById('timeRange'),
        timeValue: document.getElementById('timeValue'),
        coldRange: document.getElementById('coldRange'),
        coldValue: document.getElementById('coldValue'),
        tempRange: document.getElementById('tempRange'),
        tempValue: document.getElementById('tempValue'),
        tempTicks: document.getElementById('tempTicks'),
        yeastTypeWrap: document.getElementById('yeastTypeWrap'),
        yeastTypeSelect: document.getElementById('yeastTypeSelect'),
        startTime: document.getElementById('startTime'),
        btnToggleScheduleMode: document.getElementById('btnToggleScheduleMode'),
        lblClockMode: document.getElementById('lblClockMode'),
        ddtEnabledToggle: document.getElementById('ddtEnabledToggle'),
        ddtFieldsWrap: document.getElementById('ddtFieldsWrap'),
        ddtTargetRange: document.getElementById('ddtTargetRange'),
        ddtTargetValue: document.getElementById('ddtTargetValue'),
        flourTempRange: document.getElementById('flourTempRange'),
        flourTempValue: document.getElementById('flourTempValue'),
        mixingMethodSelect: document.getElementById('mixingMethodSelect'),
        fermentRateBadge: document.getElementById('fermentRateBadge'),
        unitWeightPreview: document.getElementById('unitWeightPreview'),
        totalWeightBadge: document.getElementById('totalWeightBadge'),
        lblHydrationSummary: document.getElementById('lblHydrationSummary'),
        barFlour: document.getElementById('barFlour'),
        barWater: document.getElementById('barWater'),
        barOil: document.getElementById('barOil'),
        barSalt: document.getElementById('barSalt'),
        barYeast: document.getElementById('barYeast'),
        legendFlour: document.getElementById('legendFlour'),
        legendWater: document.getElementById('legendWater'),
        legendOilWrap: document.getElementById('legendOilWrap'),
        legendOil: document.getElementById('legendOil'),
        legendSalt: document.getElementById('legendSalt'),
        prefermentSection: document.getElementById('prefermentSection'),
        prefTitle: document.getElementById('prefTitle'),
        prefHydrationTag: document.getElementById('prefHydrationTag'),
        lblPrefFlour: document.getElementById('lblPrefFlour'),
        lblPrefWater: document.getElementById('lblPrefWater'),
        lblPrefYeast: document.getElementById('lblPrefYeast'),
        rowPrefYeast: document.getElementById('rowPrefYeast'),
        resPrefFlour: document.getElementById('resPrefFlour'),
        resPrefWater: document.getElementById('resPrefWater'),
        resPrefYeast: document.getElementById('resPrefYeast'),
        mainDoughHeader: document.getElementById('mainDoughHeader'),
        labelMainFlour: document.getElementById('labelMainFlour'),
        labelMainWater: document.getElementById('labelMainWater'),
        labelMainYeast: document.getElementById('labelMainYeast'),
        rowSecondaryFlour: document.getElementById('rowSecondaryFlour'),
        labelSecondaryFlour: document.getElementById('labelSecondaryFlour'),
        resSecondaryFlour: document.getElementById('resSecondaryFlour'),
        bakersPctFlour: document.getElementById('bakersPctFlour'),
        bakersPctWater: document.getElementById('bakersPctWater'),
        bakersPctOil: document.getElementById('bakersPctOil'),
        bakersPctSalt: document.getElementById('bakersPctSalt'),
        bakersPctYeast: document.getElementById('bakersPctYeast'),
        resFlour: document.getElementById('resFlour'),
        resWater: document.getElementById('resWater'),
        rowOil: document.getElementById('rowOil'),
        resOil: document.getElementById('resOil'),
        resSalt: document.getElementById('resSalt'),
        rowMainYeast: document.getElementById('rowMainYeast'),
        resYeast: document.getElementById('resYeast'),
        ddtCallout: document.getElementById('ddtCallout'),
        ddtCalloutLabel: document.getElementById('ddtCalloutLabel'),
        ddtCalloutValue: document.getElementById('ddtCalloutValue'),
        salamoiaBox: document.getElementById('salamoiaBox'),
        salamoiaAmounts: document.getElementById('salamoiaAmounts'),
        perUnitWeightFooter: document.getElementById('perUnitWeightFooter'),
        totalDoughFooter: document.getElementById('totalDoughFooter'),
        scheduleContainer: document.getElementById('scheduleContainer'),
        totalDurationBadge: document.getElementById('totalDurationBadge'),
        btnResetProgress: document.getElementById('btnResetProgress'),
        timelineProgressLabel: document.getElementById('timelineProgressLabel'),
        timelineProgressPct: document.getElementById('timelineProgressPct'),
        timelineProgressFill: document.getElementById('timelineProgressFill'),
        bakeMethodTag: document.getElementById('bakeMethodTag'),
        bakingGuideSteps: document.getElementById('bakingGuideSteps'),
        internalTempTarget: document.getElementById('internalTempTarget'),
        bakeLogForm: document.getElementById('bakeLogForm'),
        logRating: document.getElementById('logRating'),
        logNotesInput: document.getElementById('logNotesInput'),
        bakeLogList: document.getElementById('bakeLogList'),
        lexiconGrid: document.getElementById('lexiconGrid'),
        activeTimerBar: document.getElementById('activeTimerBar'),
        timerBarClock: document.getElementById('timerBarClock'),
        timerBarLabel: document.getElementById('timerBarLabel'),
        btnTimerPause: document.getElementById('btnTimerPause'),
        btnTimerReset: document.getElementById('btnTimerReset'),
        btnTimerDismiss: document.getElementById('btnTimerDismiss')
    };
}

export function syncControlsFromState(el, state) {
    const isIt = state.lang !== 'en';
    document.documentElement.lang = isIt ? 'it' : 'en';
    el.body.classList.toggle('lang-it', isIt);
    el.body.classList.toggle('lang-en', !isIt);

    el.btnIt.classList.toggle('active', isIt);
    el.btnIt.setAttribute('aria-pressed', String(isIt));
    el.btnEn.classList.toggle('active', !isIt);
    el.btnEn.setAttribute('aria-pressed', String(!isIt));

    const isF = state.tempUnit !== 'C';
    el.btnTempF.classList.toggle('active', isF);
    el.btnTempF.setAttribute('aria-pressed', String(isF));
    el.btnTempC.classList.toggle('active', !isF);
    el.btnTempC.setAttribute('aria-pressed', String(!isF));

    el.styleCards.forEach((btn) => {
        const active = btn.dataset.style === state.style;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    el.prefBtns.forEach((btn) => {
        const active = btn.dataset.pref === state.preferment;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    el.flourRange.value = state.flourPerUnit;
    el.loafRange.value = state.units;
    el.hydrationRange.value = state.hydration;
    el.saltRange.value = state.saltPct;
    el.oilRange.value = state.oilPct;
    el.secondaryFlourSelect.value = state.secondaryFlourType;
    el.secondaryFlourPctRange.value = state.secondaryFlourPct;
    el.prefPctRange.value = state.prefermentPct;
    el.prefTempRange.value = state.prefermentTempF;
    el.prefHrsRange.value = state.prefermentHrs;
    el.starterPctRange.value = state.starterPct;
    el.btnStarter50.classList.toggle('active', state.starterHydration === 50);
    el.btnStarter100.classList.toggle('active', state.starterHydration !== 50);
    el.timeRange.value = state.ambientHrs;
    el.coldRange.value = state.coldHrs;
    el.tempRange.value = state.tempF;
    el.yeastTypeSelect.value = state.yeastType;

    el.ddtEnabledToggle.checked = Boolean(state.ddtEnabled);
    el.ddtTargetRange.value = state.ddtTargetF;
    el.flourTempRange.value = state.flourTempF;
    el.mixingMethodSelect.value = state.mixingMethod;

    // Schedule mode labels (fixes v4 reload bug)
    if (state.scheduleMode === 'end') {
        el.lblClockMode.textContent = isIt ? 'Orario Fine Cottura (Target)' : 'Target Bake Finish Time';
        el.btnToggleScheduleMode.textContent = isIt ? '⇄ Calcola da Orario Inizio' : '⇄ Plan by Mix Start Time';
    } else {
        el.lblClockMode.textContent = isIt ? 'Orario Inizio' : 'Start Time';
        el.btnToggleScheduleMode.textContent = isIt ? '⇄ Calcola da Fine Cottura' : '⇄ Plan by Target Bake Time';
    }

    el.presetNameInput.placeholder = isIt ? 'es. Pizza Venerdì / Filone Domenica' : 'e.g. Friday Ooni Pizza / Sunday Loaf';
    el.logNotesInput.placeholder = isIt ? 'Note su alveolatura, crosta, tempi...' : 'Notes on crumb, crust, oven spring...';
}

export function renderFlourBlendOptions(el, state) {
    const isIt = state.lang !== 'en';
    const current = state.secondaryFlourType;
    el.secondaryFlourSelect.innerHTML = Object.values(FLOUR_BLEND_TYPES).map((f) => (
        `<option value="${f.id}">${isIt ? f.labelIt : f.labelEn}</option>`
    )).join('');
    el.secondaryFlourSelect.value = current;
}

export function renderLexicon(el, lang) {
    const isIt = lang !== 'en';
    el.lexiconGrid.innerHTML = LEXICON.map((entry) => `
        <div class="lexicon-item">
            <div class="lexicon-term">
                ${entry.termIt}
                <span class="lexicon-term-alt">(${entry.termEn})</span>
            </div>
            <div class="lexicon-def">${isIt ? entry.it : entry.en}</div>
        </div>
    `).join('');
}

export function renderPresets(el, presets, lang) {
    const isIt = lang !== 'en';
    if (!presets.length) {
        el.presetChips.innerHTML = `<span class="card-subtitle">${isIt ? 'Nessuna formula salvata.' : 'No saved formulas yet.'}</span>`;
        return;
    }
    el.presetChips.innerHTML = presets.map((p) => `
        <span class="preset-chip">
            <button type="button" class="preset-load-btn" data-preset-load="${p.id}">${escapeHtml(p.name)}</button>
            <button type="button" class="preset-del-btn" data-preset-del="${p.id}" aria-label="Delete preset">×</button>
        </span>
    `).join('');
}

export function renderBakeLog(el, logEntries, lang) {
    const isIt = lang !== 'en';
    if (!logEntries.length) {
        el.bakeLogList.innerHTML = `<p class="card-subtitle">${isIt ? 'Ancora nessuna infornata registrata.' : 'No bakes logged yet.'}</p>`;
        return;
    }
    el.bakeLogList.innerHTML = logEntries.map((item) => {
        const stars = '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating);
        const dateStr = new Date(item.createdAt).toLocaleDateString(isIt ? 'it-IT' : 'en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        return `
            <div class="log-item">
                <div>
                    <div style="font-weight:700;color:#431407;">
                        ${escapeHtml(item.styleName)} • ${item.hydration}% H₂O • ${item.totalMass}g
                        <span style="color:#d97706;margin-left:0.35rem;">${stars}</span>
                    </div>
                    <div class="card-subtitle">${dateStr} • ${escapeHtml(item.preferment)}</div>
                    ${item.notes ? `<div style="margin-top:0.25rem;color:#443b33;">${escapeHtml(item.notes)}</div>` : ''}
                </div>
                <button type="button" class="preset-del-btn" data-log-del="${item.id}" aria-label="Delete log entry">×</button>
            </div>
        `;
    }).join('');
}

export function renderTimerBar(el, timerState, lang) {
    const isIt = lang !== 'en';
    if (!timerState.active) {
        el.activeTimerBar.classList.add('hidden');
        return;
    }
    el.activeTimerBar.classList.remove('hidden');
    el.activeTimerBar.classList.toggle('finished', timerState.finished);
    el.timerBarClock.textContent = formatCountdown(timerState.remainingSec);
    el.timerBarLabel.textContent = timerState.finished
        ? `${isIt ? 'Completato:' : 'Done:'} ${timerState.label}`
        : timerState.label;
    el.btnTimerPause.textContent = timerState.running
        ? (isIt ? 'Pausa' : 'Pause')
        : (isIt ? 'Riprendi' : 'Resume');
    el.btnTimerPause.classList.toggle('hidden', timerState.finished);
    el.btnTimerReset.textContent = isIt ? 'Reset' : 'Reset';
}

export function buildCopySummaryText(state, recipe, schedule) {
    const isIt = state.lang !== 'en';
    const styleObj = STYLES[state.style] || STYLES.classico;
    const styleName = isIt ? styleObj.nameIt : styleObj.nameEn;
    const unitLabel = state.units > 1
        ? (isIt ? styleObj.unitLabelPluralIt : styleObj.unitLabelPluralEn)
        : (isIt ? styleObj.unitLabelIt : styleObj.unitLabelEn);

    const lines = [
        `PANE PERFETTO v5.0 — ${styleName}`,
        `${isIt ? 'Pezzatura' : 'Yield'}: ${state.units} ${unitLabel} × ~${recipe.unitMass}g (${isIt ? 'Totale' : 'Total'}: ${recipe.totalMass}g)`,
        `${isIt ? 'Farina Totale' : 'Total Flour'}: ${recipe.totalFlour}g | ${isIt ? 'Idratazione' : 'Hydration'}: ${recipe.hydration}% (${recipe.totalWater}g) | ${isIt ? 'Sale' : 'Salt'}: ${recipe.totalSalt}g (${recipe.saltPct}%)`
    ];

    if (recipe.secondaryFlour > 0) {
        const blendObj = FLOUR_BLEND_TYPES[state.secondaryFlourType];
        const blendName = isIt ? blendObj.shortIt : blendObj.shortEn;
        lines.push(`${isIt ? 'Taglio Farine' : 'Flour Blend'}: ${recipe.primaryFlourTotal}g Base + ${recipe.secondaryFlour}g ${blendName} (${state.secondaryFlourPct}%)`);
    }

    if (recipe.totalOil > 0) {
        lines.push(`${isIt ? 'Olio EVO' : 'EVOO'}: ${recipe.totalOil}g (${recipe.oilPct}%)`);
    }

    if (state.preferment === 'biga' || state.preferment === 'poolish') {
        const pName = state.preferment === 'biga' ? 'Biga (45%)' : 'Poolish (100%)';
        lines.push(`${pName}: ${recipe.prefFlour}g ${isIt ? 'farina' : 'flour'} + ${recipe.prefWater}g ${isIt ? 'acqua' : 'water'} + ${recipe.prefYeast.toFixed(2)}g ${state.yeastType.toUpperCase()}`);
        lines.push(`${isIt ? 'Impasto Finale' : 'Final Dough'}: ${recipe.mainFlour}g ${isIt ? 'farina' : 'flour'} + ${recipe.mainWater}g ${isIt ? 'acqua' : 'water'} + ${recipe.mainYeast.toFixed(2)}g ${state.yeastType.toUpperCase()}`);
    } else if (state.preferment === 'sourdough') {
        const starterName = state.starterHydration === 50 ? 'Pasta Madre (50%)' : 'Li.Co.Li. (100%)';
        lines.push(`${starterName}: ${recipe.starterWeight}g (${state.starterPct}%) -> ${isIt ? 'Impasto' : 'Main'}: ${recipe.mainFlour}g ${isIt ? 'farina' : 'flour'} + ${recipe.mainWater}g ${isIt ? 'acqua' : 'water'}`);
    } else {
        lines.push(`${isIt ? 'Lievito' : 'Yeast'} (${state.yeastType.toUpperCase()}): ${recipe.totalYeast.toFixed(2)}g`);
    }

    if (recipe.salamoia) {
        lines.push(`${isIt ? 'Salamoia' : 'Brine'}: ${recipe.salamoia.oil}g ${isIt ? 'olio' : 'oil'} + ${recipe.salamoia.water}g ${isIt ? 'acqua' : 'water'} + ${recipe.salamoia.salt}g ${isIt ? 'sale' : 'salt'}`);
    }

    if (state.ddtEnabled) {
        lines.push(`${isIt ? 'Acqua Target DDT' : 'Target DDT Water'}: ${formatTemp(recipe.ddt.waterTempF, state.tempUnit)} (${isIt ? 'DDT' : 'Target'} ${formatTempShort(state.ddtTargetF, state.tempUnit)})`);
    }

    lines.push(`${isIt ? 'Fermentazione' : 'Fermentation'}: ${state.ambientHrs}h amb + ${state.coldHrs}h ${isIt ? 'frigo' : 'cold'} @ ${formatTemp(state.tempF, state.tempUnit)}`);
    if (schedule?.steps?.length) {
        lines.push(`${isIt ? 'Inizio' : 'Start'}: ${schedule.steps[0].formattedTime} -> ${isIt ? 'Sfornata' : 'Bake Done'}: ${new Date(schedule.bakeFinishMs).toLocaleTimeString(isIt ? 'it-IT' : 'en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}`);
    }

    return lines.join('\n');
}

/**
 * Master UI render pass: runs calculator + schedule + DOM updates.
 */
export function renderApp(el, state, checkedSteps = []) {
    const isIt = state.lang !== 'en';
    const styleObj = STYLES[state.style] || STYLES.classico;
    const recipe = calculateRecipe(state);
    const anchorDate = el.startTime.value ? new Date(el.startTime.value) : new Date();
    const schedule = generateSchedule(state, recipe, anchorDate);

    // Dynamic unit labels on sliders
    el.lblFlourUnit.textContent = isIt
        ? `Farina per ${styleObj.unitLabelIt}`
        : `Flour per ${styleObj.unitLabelEn}`;
    el.lblUnitsCount.textContent = isIt
        ? `Numero di ${styleObj.unitLabelPluralIt}`
        : `Number of ${styleObj.unitLabelPluralEn}`;

    // Readouts
    el.flourValue.textContent = `${recipe.flourPerUnit}g`;
    el.loafValue.textContent = `${recipe.units}`;
    el.hydrationValue.textContent = `${recipe.hydration}%`;
    el.saltValue.textContent = `${recipe.saltPct.toFixed(1)}%`;
    el.oilValue.textContent = `${recipe.oilPct}%`;
    el.secondaryFlourPctValue.textContent = `${recipe.secondaryFlourPct}%`;
    el.secondaryFlourPctWrap.classList.toggle('hidden', state.secondaryFlourType === 'none');

    const blendObj = FLOUR_BLEND_TYPES[state.secondaryFlourType] || FLOUR_BLEND_TYPES.none;
    el.blendNote.textContent = isIt ? blendObj.noteIt : blendObj.noteEn;

    // Preferment / Sourdough parameter drawers
    const showPref = state.preferment === 'biga' || state.preferment === 'poolish';
    const showSD = state.preferment === 'sourdough';
    el.prefermentControls.classList.toggle('hidden', !showPref);
    el.sourdoughControls.classList.toggle('hidden', !showSD);
    el.yeastTypeWrap.classList.toggle('hidden', showSD);

    el.prefPctValue.textContent = `${state.prefermentPct}%`;
    el.prefTempValue.textContent = formatTempShort(state.prefermentTempF, state.tempUnit);
    el.prefHrsValue.textContent = `${state.prefermentHrs}h`;
    el.starterPctValue.textContent = `${state.starterPct}%`;

    if (showSD && recipe.estimatedSourdoughBulkHrs) {
        el.sourdoughEstNote.textContent = isIt
            ? `Stima puntatura con ${state.starterPct}% di lievito madre a ${formatTempShort(state.tempF, state.tempUnit)}: ~${recipe.estimatedSourdoughBulkHrs}h.`
            : `Estimated bulk with ${state.starterPct}% starter at ${formatTempShort(state.tempF, state.tempUnit)}: ~${recipe.estimatedSourdoughBulkHrs}h.`;
    }

    el.timeValue.textContent = `${state.ambientHrs}h`;
    el.coldValue.textContent = `${state.coldHrs}h`;
    el.tempValue.textContent = formatTemp(state.tempF, state.tempUnit);
    el.tempTicks.innerHTML = state.tempUnit === 'C'
        ? '<span>15.6°C</span><span>23.9°C</span><span>32.2°C</span>'
        : '<span>60°F</span><span>75°F</span><span>90°F</span>';

    // DDT controls
    el.ddtFieldsWrap.classList.toggle('hidden', !state.ddtEnabled);
    el.ddtTargetValue.textContent = formatTempShort(state.ddtTargetF, state.tempUnit);
    el.flourTempValue.textContent = formatTempShort(state.flourTempF, state.tempUnit);

    el.fermentRateBadge.textContent = isIt
        ? `Cinetica Lievito: ${recipe.tempMultiplier.toFixed(2)}x`
        : `Yeast Kinetics: ${recipe.tempMultiplier.toFixed(2)}x`;

    // Banner
    el.styleBannerTitle.textContent = isIt
        ? `Profilo Tecnico • ${styleObj.nameIt}`
        : `Technical Profile • ${styleObj.nameEn}`;
    el.styleBannerDesc.textContent = isIt ? styleObj.descIt : styleObj.descEn;
    el.badgeFlourRec.textContent = isIt ? styleObj.flourRecIt : styleObj.flourRecEn;
    el.badgeBakeTemp.textContent = isIt ? styleObj.bakeTempBadgeIt : styleObj.bakeTempBadgeEn;

    // Warnings
    if (recipe.warnings.length) {
        el.warningsStack.classList.remove('hidden');
        el.warningsStack.innerHTML = recipe.warnings.map((w) => `
            <div class="warning-pill ${w.severity}">
                <span aria-hidden="true">${w.severity === 'warn' ? '⚠️' : '💡'}</span>
                <span>${isIt ? w.it : w.en}</span>
            </div>
        `).join('');
    } else {
        el.warningsStack.classList.add('hidden');
        el.warningsStack.innerHTML = '';
    }

    // Weight Badges
    const unitLabel = isIt ? styleObj.unitLabelIt : styleObj.unitLabelEn;
    el.unitWeightPreview.textContent = `~${recipe.unitMass}g / ${unitLabel.toLowerCase()}`;
    el.totalWeightBadge.textContent = `${recipe.totalMass}g`;
    el.lblHydrationSummary.textContent = isIt
        ? `${recipe.hydration}% Idratazione`
        : `${recipe.hydration}% Hydration`;

    // 100% Mass Composition Bar
    el.barFlour.style.width = `${recipe.massPct.flour}%`;
    el.barWater.style.width = `${recipe.massPct.water}%`;
    el.barOil.style.width = `${recipe.massPct.oil}%`;
    el.barSalt.style.width = `${recipe.massPct.salt}%`;
    el.barYeast.style.width = `${recipe.totalYeast > 0 ? Math.max(0.5, recipe.massPct.yeast) : 0}%`;

    el.legendFlour.textContent = `${isIt ? 'Farina' : 'Flour'} ${recipe.massPct.flour}%`;
    el.legendWater.textContent = `${isIt ? 'Acqua' : 'Water'} ${recipe.massPct.water}%`;
    el.legendSalt.textContent = `${isIt ? 'Sale' : 'Salt'} ${recipe.massPct.salt}%`;

    if (recipe.totalOil > 0) {
        el.legendOilWrap.classList.remove('hidden');
        el.legendOil.textContent = `${isIt ? 'Olio' : 'Oil'} ${recipe.massPct.oil}%`;
        el.rowOil.classList.remove('hidden');
        el.resOil.textContent = `${recipe.totalOil}g`;
        el.bakersPctOil.textContent = `${recipe.oilPct}% Baker's`;
    } else {
        el.legendOilWrap.classList.add('hidden');
        el.rowOil.classList.add('hidden');
    }

    // Stage 1: Pre-ferment / Sourdough display
    if (state.preferment === 'biga' || state.preferment === 'poolish') {
        const isBiga = state.preferment === 'biga';
        el.prefermentSection.classList.remove('hidden');
        el.mainDoughHeader.classList.remove('hidden');
        el.rowPrefYeast.classList.remove('hidden');

        el.prefTitle.textContent = isBiga
            ? (isIt ? `1. Biga (${state.prefermentHrs}h prima)` : `1. Biga (${state.prefermentHrs}h prior)`)
            : (isIt ? `1. Poolish (${state.prefermentHrs}h prima)` : `1. Poolish (${state.prefermentHrs}h prior)`);
        el.prefHydrationTag.textContent = isBiga ? '45% H₂O' : '100% H₂O';
        el.lblPrefFlour.textContent = isIt ? `Farina Prefermento (${state.prefermentPct}%)` : `Pre-ferment Flour (${state.prefermentPct}%)`;
        el.lblPrefWater.textContent = isIt ? 'Acqua Prefermento' : 'Pre-ferment Water';
        el.lblPrefYeast.textContent = isIt ? 'Lievito Prefermento' : 'Pre-ferment Yeast';
        el.resPrefFlour.textContent = `${recipe.prefFlour}g`;
        el.resPrefWater.textContent = `${recipe.prefWater}g`;
        el.resPrefYeast.textContent = `${recipe.prefYeast.toFixed(2)}g`;

        el.labelMainFlour.textContent = isIt ? 'Farina Rinfresco' : 'Main Dough Flour';
        el.labelMainWater.textContent = isIt ? 'Acqua Rinfresco' : 'Main Dough Water';
        el.bakersPctFlour.textContent = `${isIt ? 'Totale farina:' : 'Total flour:'} ${recipe.totalFlour}g`;
        el.bakersPctWater.textContent = `${isIt ? 'Totale acqua:' : 'Total water:'} ${recipe.totalWater}g (${recipe.hydration}%)`;
    } else if (state.preferment === 'sourdough') {
        const isPastaMadre = state.starterHydration === 50;
        el.prefermentSection.classList.remove('hidden');
        el.mainDoughHeader.classList.remove('hidden');
        el.rowPrefYeast.classList.add('hidden');

        el.prefTitle.textContent = isPastaMadre
            ? (isIt ? `1. Pasta Madre (${state.starterPct}% inoculo)` : `1. Stiff Starter / Pasta Madre (${state.starterPct}%)`)
            : (isIt ? `1. Li.Co.Li. (${state.starterPct}% inoculo)` : `1. Liquid Starter / Li.Co.Li. (${state.starterPct}%)`);
        el.prefHydrationTag.textContent = `${state.starterHydration}% H₂O`;
        el.lblPrefFlour.textContent = isIt ? 'Lievito Madre Attivo Totale' : 'Active Sourdough Starter';
        el.lblPrefWater.textContent = isIt ? 'Composizione (Farina + Acqua)' : 'Starter Breakdown (Flour + Water)';
        el.resPrefFlour.textContent = `${recipe.starterWeight}g`;
        el.resPrefWater.textContent = `${recipe.starterFlour}g + ${recipe.starterWater}g`;

        el.labelMainFlour.textContent = isIt ? 'Farina Impasto' : 'Main Dough Flour';
        el.labelMainWater.textContent = isIt ? 'Acqua Impasto' : 'Main Dough Water';
        el.bakersPctFlour.textContent = `${isIt ? 'Totale farina:' : 'Total flour:'} ${recipe.totalFlour}g`;
        el.bakersPctWater.textContent = `${isIt ? 'Totale acqua:' : 'Total water:'} ${recipe.totalWater}g (${recipe.hydration}%)`;
    } else {
        el.prefermentSection.classList.add('hidden');
        el.mainDoughHeader.classList.add('hidden');
        el.labelMainFlour.textContent = isIt ? 'Farina Totale' : 'Total Flour';
        el.labelMainWater.textContent = isIt ? 'Acqua' : 'Water';
        el.bakersPctFlour.textContent = '100% Baker\'s';
        el.bakersPctWater.textContent = `${recipe.hydration}% Baker's`;
    }

    el.resFlour.textContent = `${recipe.mainFlour}g`;
    el.resWater.textContent = `${recipe.mainWater}g`;
    el.resSalt.textContent = `${recipe.totalSalt}g`;
    el.bakersPctSalt.textContent = `${recipe.saltPct.toFixed(1)}% Baker's`;

    // Secondary Flour Row
    if (recipe.mainSecondaryFlour > 0) {
        const blendName = isIt ? blendObj.shortIt : blendObj.shortEn;
        el.rowSecondaryFlour.classList.remove('hidden');
        el.labelSecondaryFlour.textContent = isIt
            ? `↳ ${recipe.mainPrimaryFlour}g Base + ${recipe.mainSecondaryFlour}g ${blendName} (${recipe.secondaryFlourPct}%)`
            : `↳ ${recipe.mainPrimaryFlour}g Base + ${recipe.mainSecondaryFlour}g ${blendName} (${recipe.secondaryFlourPct}%)`;
        el.resSecondaryFlour.textContent = `${recipe.mainSecondaryFlour}g`;
    } else {
        el.rowSecondaryFlour.classList.add('hidden');
    }

    // Main Yeast Row
    if (state.preferment === 'sourdough') {
        el.rowMainYeast.classList.add('hidden');
    } else {
        el.rowMainYeast.classList.remove('hidden');
        const yeastNames = {
            idy: isIt ? 'Lievito Secco Istantaneo (IDY)' : 'Instant Dry Yeast (IDY)',
            ady: isIt ? 'Lievito Secco Attivo (ADY)' : 'Active Dry Yeast (ADY)',
            fresh: isIt ? 'Lievito di Birra Fresco' : 'Fresh Cake Yeast'
        };
        el.labelMainYeast.textContent = state.preferment === 'none'
            ? yeastNames[state.yeastType]
            : `${yeastNames[state.yeastType]} (${isIt ? 'Impasto' : 'Main'})`;
        el.bakersPctYeast.textContent = `${recipe.effectiveYeastPct.toFixed(2)}% tot • ${formatTempShort(state.tempF, state.tempUnit)}`;
        el.resYeast.textContent = `${recipe.mainYeast.toFixed(2)}g`;
    }

    // DDT Callout
    if (state.ddtEnabled) {
        el.ddtCallout.classList.remove('hidden');
        el.ddtCalloutLabel.textContent = isIt
            ? `💧 Acqua Target (DDT ${formatTempShort(state.ddtTargetF, state.tempUnit)}):`
            : `💧 Target Water (DDT ${formatTempShort(state.ddtTargetF, state.tempUnit)}):`;
        let suffix = '';
        if (recipe.ddt.warning === 'ice') {
            suffix = isIt ? ' • Usa ghiaccio' : ' • Use ice water';
        } else if (recipe.ddt.warning === 'too_hot') {
            suffix = isIt ? ' • Molto calda' : ' • Very warm';
        }
        el.ddtCalloutValue.textContent = `${formatTemp(recipe.ddt.waterTempF, state.tempUnit)}${suffix}`;
    } else {
        el.ddtCallout.classList.add('hidden');
    }

    // Focaccia Salamoia
    if (recipe.salamoia) {
        el.salamoiaBox.classList.remove('hidden');
        el.salamoiaAmounts.textContent = isIt
            ? `${recipe.salamoia.oil}g Olio EVO + ${recipe.salamoia.water}g Acqua tiepida + ${recipe.salamoia.salt}g Sale grosso in fiocchi`
            : `${recipe.salamoia.oil}g EVOO + ${recipe.salamoia.water}g Warm Water + ${recipe.salamoia.salt}g Flaky Sea Salt`;
    } else {
        el.salamoiaBox.classList.add('hidden');
    }

    el.perUnitWeightFooter.textContent = `${recipe.unitMass}g × ${recipe.units}`;
    el.totalDoughFooter.textContent = `Tot: ${recipe.totalMass}g`;

    // Baking Guide Panel
    el.bakeMethodTag.textContent = isIt ? styleObj.bakeTagIt : styleObj.bakeTagEn;
    el.internalTempTarget.textContent = isIt ? styleObj.internalTempIt : styleObj.internalTempEn;
    const guideSteps = isIt ? styleObj.guideIt : styleObj.guideEn;
    el.bakingGuideSteps.innerHTML = guideSteps.map((s) => `<p>${s}</p>`).join('');

    // Schedule Timeline
    const totalHrs = Math.floor(schedule.totalMinutes / 60);
    const totalMins = schedule.totalMinutes % 60;
    el.totalDurationBadge.textContent = isIt
        ? `Totale: ${totalHrs}h ${totalMins}m`
        : `Total: ${totalHrs}h ${totalMins}m`;

    const checkedSet = new Set(checkedSteps);
    const doneCount = schedule.steps.filter((s) => checkedSet.has(s.id)).length;
    const totalCount = schedule.steps.length;
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

    el.timelineProgressLabel.textContent = isIt
        ? `${doneCount} / ${totalCount} completati`
        : `${doneCount} / ${totalCount} completed`;
    el.timelineProgressPct.textContent = `${pct}%`;
    el.timelineProgressFill.style.width = `${pct}%`;

    el.scheduleContainer.innerHTML = schedule.steps.map((st, idx) => {
        const isEdge = idx === 0 || idx === schedule.steps.length - 1;
        const isDone = checkedSet.has(st.id);
        const timerBtn = st.timerMinutes
            ? `<button type="button" class="timer-start-btn no-print" data-timer-step="${st.id}" data-timer-min="${st.timerMinutes}" data-timer-label="${escapeHtml(st.title)}">⏱ ${st.timerMinutes}m</button>`
            : '';

        return `
            <div class="timeline-item ${isEdge ? 'edge' : ''} ${isDone ? 'done' : ''}">
                <div class="timeline-dot" aria-hidden="true"></div>
                <div class="timeline-card">
                    <div class="timeline-card-top">
                        <label class="timeline-check-label">
                            <input type="checkbox" class="timeline-check no-print" data-step-check="${st.id}" ${isDone ? 'checked' : ''}>
                            <div>
                                <div class="timeline-title">${escapeHtml(st.title)}</div>
                                <div class="timeline-desc">${escapeHtml(st.desc)}</div>
                            </div>
                        </label>
                        <div class="timeline-right">
                            <span class="timeline-time-badge mono-font">${escapeHtml(st.formattedTime)}</span>
                            ${timerBtn}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    return { recipe, schedule };
}

function escapeHtml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
