import { STYLES, formatTemp } from './styles.js';

const timeFormatters = {
    it: new Intl.DateTimeFormat('it-IT', { weekday: 'short', hour: '2-digit', minute: '2-digit' }),
    en: new Intl.DateTimeFormat('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' })
};

export function formatScheduleTime(ms, lang = 'it') {
    const fmt = lang === 'en' ? timeFormatters.en : timeFormatters.it;
    return fmt.format(new Date(ms));
}

function formatOffsetBadge(offsetMin) {
    if (offsetMin === 0) return '0:00';
    const sign = offsetMin < 0 ? '-' : '+';
    const abs = Math.abs(offsetMin);
    const hrs = Math.floor(abs / 60);
    const mins = abs % 60;
    return `${sign}${hrs}:${String(mins).padStart(2, '0')}`;
}

/**
 * Generates a chronologically ordered Tabella di Marcia schedule
 * supporting forward ('start') and reverse ('end' = target bake finish) modes.
 */
export function generateSchedule(state, recipe, anchorDate = new Date()) {
    const isIt = state.lang !== 'en';
    const tempUnit = state.tempUnit || 'F';
    const styleObj = STYLES[state.style] || STYLES.classico;
    const anchorMs = anchorDate instanceof Date && !Number.isNaN(anchorDate.getTime())
        ? anchorDate.getTime()
        : Date.now();

    const rawSteps = [];
    const preferment = state.preferment || 'none';
    const ambientHrs = Number(state.ambientHrs) || styleObj.ambientHrs;
    const coldHrs = Number(state.coldHrs) || 0;

    // 1. Lead Step (Pre-ferment or Sourdough Starter Refresh)
    let leadHours = 0;
    if (preferment === 'biga' || preferment === 'poolish') {
        leadHours = Number(state.prefermentHrs) || (preferment === 'biga' ? 16 : 12);
        const pName = preferment === 'biga' ? 'Biga' : 'Poolish';
        const prefTempStr = formatTemp(state.prefermentTempF ?? (preferment === 'biga' ? 64 : 72), tempUnit);
        rawSteps.push({
            id: 'step-preferment',
            order: 10,
            offsetMin: -leadHours * 60,
            durationMin: 15,
            timerMinutes: null,
            title: isIt ? `Preparazione ${pName}` : `Mix ${pName} Pre-ferment`,
            desc: isIt
                ? `Unisci ${recipe.prefFlour}g farina, ${recipe.prefWater}g acqua e ${recipe.prefYeast.toFixed(2)}g lievito. Fermenta ${leadHours}h a ${prefTempStr}.`
                : `Combine ${recipe.prefFlour}g flour, ${recipe.prefWater}g water, and ${recipe.prefYeast.toFixed(2)}g yeast. Ferment ${leadHours}h at ${prefTempStr}.`
        });
    } else if (preferment === 'sourdough') {
        leadHours = 5;
        const starterLabel = state.starterHydration === 50 ? 'Pasta Madre (50%)' : 'Li.Co.Li. (100%)';
        rawSteps.push({
            id: 'step-starter-refresh',
            order: 10,
            offsetMin: -leadHours * 60,
            durationMin: 15,
            timerMinutes: null,
            title: isIt ? `Rinfresco ${starterLabel}` : `Refresh ${starterLabel} Starter`,
            desc: isIt
                ? `Rinfresca il lievito madre affinché raddoppi/triplichi al picco di attività (${recipe.starterWeight}g pronti per l'impasto).`
                : `Feed your starter so it peaks (2–3× volume) right at mix time (${recipe.starterWeight}g active starter needed).`
        });
    }

    // 2. t = 0: Main Dough Mix & Autolyse
    const waterTempStr = formatTemp(recipe.ddt.waterTempF, tempUnit);
    const ddtClauseIt = state.ddtEnabled ? ` Acqua target DDT: ${waterTempStr}.` : '';
    const ddtClauseEn = state.ddtEnabled ? ` Target DDT water: ${waterTempStr}.` : '';

    rawSteps.push({
        id: 'step-mix',
        order: 20,
        offsetMin: 0,
        durationMin: 20,
        timerMinutes: 20,
        title: isIt ? 'Impasto Principale & Autolisi' : 'Main Dough Mix & Autolyse',
        desc: preferment === 'sourdough'
            ? (isIt
                ? `Unisci ${recipe.mainFlour}g farina, ${recipe.mainWater}g acqua e ${recipe.starterWeight}g lievito madre.${ddtClauseIt} Riposa 20 min poi aggiungi ${recipe.totalSalt}g sale.`
                : `Mix ${recipe.mainFlour}g flour, ${recipe.mainWater}g water, and ${recipe.starterWeight}g active starter.${ddtClauseEn} Rest 20 min, then add ${recipe.totalSalt}g salt.`)
            : (isIt
                ? `Impasta ${recipe.mainFlour}g farina, ${recipe.mainWater}g acqua e lievito${preferment !== 'none' ? ' + prefermento' : ''}.${ddtClauseIt} Aggiungi ${recipe.totalSalt}g sale${recipe.totalOil > 0 ? ` e ${recipe.totalOil}g olio` : ''} a maglia avviata.`
                : `Mix ${recipe.mainFlour}g flour, ${recipe.mainWater}g water, and yeast${preferment !== 'none' ? ' + pre-ferment' : ''}.${ddtClauseEn} Incorporate ${recipe.totalSalt}g salt${recipe.totalOil > 0 ? ` and ${recipe.totalOil}g oil` : ''} once gluten develops.`)
    });

    // 3. Folds during early bulk fermentation
    const bulkMinutes = Math.round(ambientHrs * 60 * 0.65);
    const finalProofMinutes = Math.round(ambientHrs * 60 * 0.35);
    const foldOffset = bulkMinutes >= 90 ? 30 : 20;
    const foldInterval = bulkMinutes >= 90 ? 30 : 20;
    const isCoil = state.style === 'ciabatta' || recipe.hydration >= 75;

    rawSteps.push({
        id: 'step-folds',
        order: 30,
        offsetMin: foldOffset,
        durationMin: foldInterval,
        timerMinutes: foldInterval,
        title: isIt
            ? (isCoil ? '2× Coil Folds (Pieghe in Ciotola)' : '2× Giri di Pieghe (Stretch & Fold)')
            : (isCoil ? '2× Gentle Coil Folds' : '2× Stretch & Fold Sets'),
        desc: isIt
            ? `Esegui 2 serie di pieghe a distanza di ${foldInterval} min per dare forza e tensione alla maglia glutinica.`
            : `Perform 2 sets of folds spaced ${foldInterval} min apart to build dough strength and vertical structure.`
    });

    // 4. Cold Retard (optional)
    let cursorMin = bulkMinutes;
    if (coldHrs > 0) {
        const fridgeStr = formatTemp(38, tempUnit);
        rawSteps.push({
            id: 'step-cold-retard',
            order: 40,
            offsetMin: cursorMin,
            durationMin: coldHrs * 60,
            timerMinutes: null,
            title: isIt ? `Maturazione in Frigo (${coldHrs}h a ${fridgeStr})` : `Cold Retard in Fridge (${coldHrs}h at ${fridgeStr})`,
            desc: isIt
                ? 'Copri ermeticamente e riponi in frigorifero per lo sviluppo enzimatico di aromi e digeribilità.'
                : 'Cover airtight and refrigerate for slow enzymatic flavor development and digestibility.'
        });
        cursorMin += coldHrs * 60;
    }

    // 5. Divide & Shape (using exact recipe.unitMass)
    const unitLabelIt = state.units > 1 ? styleObj.unitLabelPluralIt.toLowerCase() : styleObj.unitLabelIt.toLowerCase();
    const unitLabelEn = state.units > 1 ? styleObj.unitLabelPluralEn.toLowerCase() : styleObj.unitLabelEn.toLowerCase();
    let shapeDescIt;
    let shapeDescEn;

    if (state.style === 'pizza') {
        shapeDescIt = `Staglia e pirla ${state.units} ${unitLabelIt} da ~${recipe.unitMass}g cad. con chiusura stretta sul fondo.`;
        shapeDescEn = `Divide and tightly ball ${state.units} ${unitLabelEn} at ~${recipe.unitMass}g each.`;
    } else if (state.style === 'focaccia') {
        shapeDescIt = `Stendi delicatamente in ${state.units} ${unitLabelIt} ben oliata (~${recipe.unitMass}g cad.) e lascia rilassare per l'appretto.`;
        shapeDescEn = `Transfer to ${state.units} generously oiled ${unitLabelEn} (~${recipe.unitMass}g each) and stretch gently.`;
    } else {
        shapeDescIt = `Rovescia sul banco, staglia ${state.units} ${unitLabelIt} da ~${recipe.unitMass}g cad., pre-forma e chiudi con tensione superficiale.`;
        shapeDescEn = `Turn out onto bench, divide ${state.units} ${unitLabelEn} (~${recipe.unitMass}g each), pre-shape, and shape with surface tension.`;
    }

    rawSteps.push({
        id: 'step-shape',
        order: 50,
        offsetMin: cursorMin,
        durationMin: 15,
        timerMinutes: null,
        title: isIt ? 'Staglio e Formatura' : 'Divide & Shape',
        desc: isIt ? shapeDescIt : shapeDescEn
    });

    // 6. Preheat & Bake (chronologically sorted so Preheat is always accurate even on short proofs)
    const bakeOffset = cursorMin + finalProofMinutes;
    const preheatOffset = bakeOffset - styleObj.preheatMin;
    const bakeBadge = isIt ? styleObj.bakeTempBadgeIt : styleObj.bakeTempBadgeEn;

    rawSteps.push({
        id: 'step-preheat',
        order: 55,
        offsetMin: preheatOffset,
        durationMin: styleObj.preheatMin,
        timerMinutes: styleObj.preheatMin,
        title: isIt ? 'Accensione Forno (Preriscaldamento)' : 'Preheat Oven / Baking Vessel',
        desc: isIt
            ? `Preriscalda forno / ghisa / pietra per ${styleObj.preheatMin} min (${bakeBadge}).`
            : `Preheat oven, Dutch oven, or stone for ${styleObj.preheatMin} min (${bakeBadge}).`
    });

    rawSteps.push({
        id: 'step-bake',
        order: 60,
        offsetMin: bakeOffset,
        durationMin: styleObj.bakeDurationMin,
        timerMinutes: styleObj.bakeDurationMin,
        title: isIt ? 'Infornata e Cottura' : 'Score & Bake',
        desc: isIt
            ? `Fine appretto (${finalProofMinutes} min). Inforna seguendo il protocollo termico (${styleObj.bakeDurationMin} min).`
            : `Final proof complete (${finalProofMinutes} min). Load into oven per thermal protocol (${styleObj.bakeDurationMin} min).`
    });

    // 7. Cooling (when applicable)
    if (styleObj.coolMin > 0) {
        rawSteps.push({
            id: 'step-cool',
            order: 70,
            offsetMin: bakeOffset + styleObj.bakeDurationMin,
            durationMin: styleObj.coolMin,
            timerMinutes: styleObj.coolMin,
            title: isIt ? 'Raffreddamento su Griglia' : 'Wire Rack Cooling',
            desc: isIt
                ? `Lascia stabilizzare la mollica su griglia rialzata per ${styleObj.coolMin} min prima del taglio.`
                : `Cool on a wire rack for ${styleObj.coolMin} min so crumb starches set cleanly before slicing.`
        });
    }

    // Sort chronologically, breaking ties by workflow order
    rawSteps.sort((a, b) => (a.offsetMin - b.offsetMin) || (a.order - b.order));

    const firstOffsetMin = rawSteps[0].offsetMin;
    const bakeFinishOffsetMin = bakeOffset + styleObj.bakeDurationMin;

    let tZeroMs;
    if (state.scheduleMode === 'end') {
        tZeroMs = anchorMs - (bakeFinishOffsetMin * 60000);
    } else {
        tZeroMs = anchorMs - (firstOffsetMin * 60000);
    }

    const steps = rawSteps.map((st) => {
        const timestampMs = tZeroMs + (st.offsetMin * 60000);
        return {
            ...st,
            badge: formatOffsetBadge(st.offsetMin),
            timestampMs,
            formattedTime: formatScheduleTime(timestampMs, state.lang)
        };
    });

    const totalMinutes = bakeFinishOffsetMin - firstOffsetMin;
    const bakeFinishMs = tZeroMs + (bakeFinishOffsetMin * 60000);
    const startMs = tZeroMs + (firstOffsetMin * 60000);

    return {
        steps,
        totalMinutes,
        bakeFinishMs,
        startMs
    };
}
