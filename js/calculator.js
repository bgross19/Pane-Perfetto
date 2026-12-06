import { STYLES, MIXING_FRICTION_F, formatTemp } from './styles.js';

export function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

/**
 * Compute thermal multiplier and baseline Instant Dry Yeast (IDY) ratio
 * calibrated to 0.50% IDY at 72°F over 4 effective fermentation hours.
 */
export function calculateYeastParams({ ambientHrs, coldHrs = 0, tempF = 72, yeastType = 'idy' }) {
    const tempMultiplier = Math.pow(2, (tempF - 72) / 15);
    const effectiveHours = Math.max(0.5, ambientHrs + (coldHrs * 0.12));
    const baseIdyPct = 0.005 * Math.pow(4 / effectiveHours, 0.85) / tempMultiplier;
    const yeastConversion = yeastType === 'ady' ? 1.25 : (yeastType === 'fresh' ? 3.0 : 1.0);

    return {
        tempMultiplier,
        effectiveHours,
        baseIdyPct,
        yeastConversion
    };
}

/**
 * Desired Dough Temperature (DDT) water temperature calculator.
 * Uses 3-factor rule for direct dough (Room + Flour + Friction)
 * and 4-factor rule when a pre-ferment or starter is included.
 */
export function calculateWaterTemp({
    ddtTargetF = 76,
    tempF = 72,
    flourTempF = 70,
    mixingMethod = 'hand',
    preferment = 'none',
    prefermentTempF = 64
}) {
    const frictionF = MIXING_FRICTION_F[mixingMethod] ?? 2;
    let waterTempF;

    if (preferment === 'none') {
        waterTempF = (3 * ddtTargetF) - tempF - flourTempF - frictionF;
    } else {
        const prefT = preferment === 'sourdough' ? tempF : prefermentTempF;
        waterTempF = (4 * ddtTargetF) - tempF - flourTempF - prefT - frictionF;
    }

    let warning = null;
    if (waterTempF < 40) {
        warning = 'ice';
    } else if (waterTempF > 105) {
        warning = 'too_hot';
    }

    return {
        waterTempF: Math.round(waterTempF),
        frictionF,
        warning
    };
}

/**
 * Full Baker's Math & Fermentation engine for Pane Perfetto v5.0.
 */
export function calculateRecipe(inputs) {
    const styleObj = STYLES[inputs.style] || STYLES.classico;
    const flourPerUnit = Math.max(50, Number(inputs.flourPerUnit) || styleObj.flourPerUnit);
    const units = Math.max(1, Math.round(Number(inputs.units) || 1));
    const hydration = clamp(Number(inputs.hydration) || styleObj.hydration, 45, 100);
    const saltPct = clamp(inputs.saltPct !== undefined ? Number(inputs.saltPct) : styleObj.saltPct, 0.5, 4.0);
    const oilPct = clamp(inputs.oilPct !== undefined ? Number(inputs.oilPct) : styleObj.oilPct, 0, 15);
    const ambientHrs = clamp(Number(inputs.ambientHrs) || 4, 1, 24);
    const coldHrs = clamp(Number(inputs.coldHrs) || 0, 0, 96);
    const tempF = clamp(Number(inputs.tempF) || 72, 50, 100);
    const preferment = inputs.preferment || 'none';
    const yeastType = inputs.yeastType || 'idy';

    const totalFlour = Math.round(flourPerUnit * units);
    const totalWater = Math.round(totalFlour * (hydration / 100));
    const totalSalt = +(totalFlour * (saltPct / 100)).toFixed(1);
    const totalOil = Math.round(totalFlour * (oilPct / 100));

    const { tempMultiplier, effectiveHours, baseIdyPct, yeastConversion } = calculateYeastParams({
        ambientHrs,
        coldHrs,
        tempF,
        yeastType
    });

    let prefFlour = 0;
    let prefWater = 0;
    let prefYeast = 0;
    let starterWeight = 0;
    let starterFlour = 0;
    let starterWater = 0;
    let mainFlour = totalFlour;
    let mainWater = totalWater;
    let mainYeast = 0;
    let poolishCapped = false;
    let estimatedSourdoughBulkHrs = null;

    if (preferment === 'biga') {
        const prefPct = clamp(Number(inputs.prefermentPct) || 30, 15, 50);
        const prefRatio = prefPct / 100;
        const prefTempF = clamp(Number(inputs.prefermentTempF) || 64, 55, 85);
        const prefHrs = clamp(Number(inputs.prefermentHrs) || 16, 8, 24);
        const prefTempMult = Math.pow(2, (prefTempF - 64) / 15);

        prefFlour = Math.round(totalFlour * prefRatio);
        prefWater = Math.round(prefFlour * 0.45);
        prefYeast = Math.max(
            0.10,
            +(prefFlour * (0.003 * Math.pow(16 / prefHrs, 0.85) / prefTempMult) * yeastConversion).toFixed(2)
        );
        mainFlour = totalFlour - prefFlour;
        mainWater = Math.max(0, totalWater - prefWater);

        const reduction = Math.max(0.25, 1 - prefRatio * 1.5);
        mainYeast = Math.max(0.10, +(totalFlour * baseIdyPct * reduction * yeastConversion).toFixed(2));
    } else if (preferment === 'poolish') {
        const prefPct = clamp(Number(inputs.prefermentPct) || 30, 15, 50);
        const prefRatio = prefPct / 100;
        const prefTempF = clamp(Number(inputs.prefermentTempF) || 72, 55, 85);
        const prefHrs = clamp(Number(inputs.prefermentHrs) || 12, 6, 20);
        const prefTempMult = Math.pow(2, (prefTempF - 72) / 15);

        const desiredPrefFlour = Math.round(totalFlour * prefRatio);
        if (desiredPrefFlour > totalWater) {
            prefFlour = totalWater;
            poolishCapped = true;
        } else {
            prefFlour = desiredPrefFlour;
        }
        prefWater = prefFlour;
        prefYeast = Math.max(
            0.10,
            +(prefFlour * (0.002 * Math.pow(12 / prefHrs, 0.85) / prefTempMult) * yeastConversion).toFixed(2)
        );
        mainFlour = totalFlour - prefFlour;
        mainWater = Math.max(0, totalWater - prefWater);

        const actualRatio = totalFlour > 0 ? prefFlour / totalFlour : prefRatio;
        const reduction = Math.max(0.25, 1 - actualRatio * 1.5);
        mainYeast = Math.max(0.10, +(totalFlour * baseIdyPct * reduction * yeastConversion).toFixed(2));
    } else if (preferment === 'sourdough') {
        const starterPct = clamp(Number(inputs.starterPct) || 20, 10, 35);
        const inoc = starterPct / 100;
        const starterHydration = Number(inputs.starterHydration) === 50 ? 50 : 100;
        const sh = starterHydration / 100;

        starterWeight = Math.round(totalFlour * inoc);
        starterFlour = Math.round(starterWeight / (1 + sh));
        starterWater = starterWeight - starterFlour;
        mainFlour = totalFlour - starterFlour;
        mainWater = Math.max(0, totalWater - starterWater);
        prefYeast = 0;
        mainYeast = 0;
        estimatedSourdoughBulkHrs = +(4.5 * (0.20 / inoc) / tempMultiplier).toFixed(1);
    } else {
        // Direct dough: strictly zero pre-ferment yeast (fixes v4 phantom 0.10g bug)
        prefYeast = 0;
        mainYeast = Math.max(0.15, +(totalFlour * baseIdyPct * yeastConversion).toFixed(2));
    }

    // Flour blend split (secondary flour lives in the main dough mix)
    const secondaryFlourType = inputs.secondaryFlourType || 'none';
    const secondaryFlourPct = secondaryFlourType === 'none'
        ? 0
        : clamp(Number(inputs.secondaryFlourPct) || 0, 0, 50);

    let secondaryFlour = 0;
    if (secondaryFlourType !== 'none' && secondaryFlourPct > 0) {
        secondaryFlour = Math.min(mainFlour, Math.round(totalFlour * (secondaryFlourPct / 100)));
    }
    const primaryFlourTotal = totalFlour - secondaryFlour;
    const mainSecondaryFlour = secondaryFlour;
    const mainPrimaryFlour = mainFlour - mainSecondaryFlour;

    const totalYeast = +(prefYeast + mainYeast).toFixed(2);
    const totalMass = Math.round(totalFlour + totalWater + totalSalt + totalOil + totalYeast);
    const unitMass = Math.round(totalMass / units);
    const effectiveYeastPct = totalFlour > 0 ? +((totalYeast / totalFlour) * 100).toFixed(2) : 0;

    const safeTotalMass = Math.max(1, totalMass);
    const massPct = {
        flour: +((totalFlour / safeTotalMass) * 100).toFixed(1),
        water: +((totalWater / safeTotalMass) * 100).toFixed(1),
        oil: +((totalOil / safeTotalMass) * 100).toFixed(1),
        salt: +((totalSalt / safeTotalMass) * 100).toFixed(1),
        yeast: +((totalYeast / safeTotalMass) * 100).toFixed(2)
    };

    const ddt = calculateWaterTemp({
        ddtTargetF: inputs.ddtTargetF ?? 76,
        tempF,
        flourTempF: inputs.flourTempF ?? 70,
        mixingMethod: inputs.mixingMethod || 'hand',
        preferment,
        prefermentTempF: inputs.prefermentTempF ?? (preferment === 'biga' ? 64 : 72)
    });

    const salamoia = styleObj.id === 'focaccia'
        ? {
            oil: Math.round(totalFlour * 0.06),
            water: Math.round(totalFlour * 0.06),
            salt: +(totalFlour * 0.008).toFixed(1)
        }
        : null;

    // Smart Baking Warnings
    const warnings = [];
    const tempUnit = inputs.tempUnit || 'F';

    if (hydration >= 75) {
        warnings.push({
            code: 'high_hydration',
            severity: 'info',
            it: `Idratazione alta (${hydration}%): usa una farina forte (W300+) e pieghe delicate in ciotola (coil folds).`,
            en: `High hydration (${hydration}%): use strong high-protein flour (W300+) and gentle coil folds.`
        });
    }

    if (coldHrs >= 24) {
        warnings.push({
            code: 'long_cold_retard',
            severity: 'info',
            it: `Maturazione lunga (${coldHrs}h in frigo): consigliata farina W280–320+ per tenere la maglia glutinica.`,
            en: `Extended cold retard (${coldHrs}h): W280–320+ flour is recommended to maintain gluten integrity.`
        });
    }

    if (tempF >= 82) {
        warnings.push({
            code: 'warm_kitchen',
            severity: 'warn',
            it: `Cucina calda (${formatTemp(tempF, tempUnit)}): usa acqua fredda secondo il calcolo DDT e controlla il raddoppio in anticipo.`,
            en: `Warm kitchen (${formatTemp(tempF, tempUnit)}): use chilled mixing water per DDT and watch bulk rise closely.`
        });
    }

    const finalProofMinutes = Math.round(ambientHrs * 60 * 0.35);
    if (finalProofMinutes < styleObj.preheatMin) {
        warnings.push({
            code: 'short_preheat_overlap',
            severity: 'info',
            it: `Appretto breve (${finalProofMinutes}m): l'accensione del forno (${styleObj.preheatMin}m) inizia prima dello staglio per arrivare a temperatura in tempo.`,
            en: `Short final proof (${finalProofMinutes}m): oven preheat (${styleObj.preheatMin}m) begins before shaping so your baking vessel reaches full heat.`
        });
    }

    if (poolishCapped) {
        warnings.push({
            code: 'poolish_capped',
            severity: 'warn',
            it: `Poolish limitato a ${prefFlour}g di farina (100% H₂O) per non superare l'acqua totale disponibile (${totalWater}g).`,
            en: `Poolish capped at ${prefFlour}g flour (100% H₂O) so pre-ferment water does not exceed total recipe water (${totalWater}g).`
        });
    }

    if ((secondaryFlourType === 'whole_wheat' || secondaryFlourType === 'rye') && secondaryFlourPct >= 20 && hydration < 70) {
        warnings.push({
            code: 'whole_grain_hydration',
            severity: 'info',
            it: `Con ${secondaryFlourPct}% di farina integrale/segale l'impasto può risultare asciutto: valuta ${hydration + 4}% di idratazione.`,
            en: `With ${secondaryFlourPct}% whole wheat/rye the dough may feel tight: consider bumping hydration toward ${hydration + 4}%.`
        });
    }

    return {
        style: styleObj.id,
        flourPerUnit,
        units,
        hydration,
        saltPct,
        oilPct,
        totalFlour,
        primaryFlourTotal,
        secondaryFlour,
        secondaryFlourType,
        secondaryFlourPct,
        totalWater,
        totalSalt,
        totalOil,
        totalYeast,
        effectiveYeastPct,
        prefFlour,
        prefWater,
        prefYeast,
        poolishCapped,
        starterWeight,
        starterFlour,
        starterWater,
        estimatedSourdoughBulkHrs,
        mainFlour,
        mainPrimaryFlour,
        mainSecondaryFlour,
        mainWater,
        mainYeast,
        totalMass,
        unitMass,
        massPct,
        tempMultiplier,
        effectiveHours,
        ddt,
        salamoia,
        warnings
    };
}
