import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateYeastParams, calculateWaterTemp, calculateRecipe } from '../js/calculator.js';
import { DEFAULT_STATE } from '../js/styles.js';

describe('calculateYeastParams', () => {
    test('baseline at 72F and 4h gives 0.50% IDY', () => {
        const res = calculateYeastParams({ ambientHrs: 4, coldHrs: 0, tempF: 72, yeastType: 'idy' });
        assert.equal(res.tempMultiplier, 1);
        assert.equal(res.effectiveHours, 4);
        assert.ok(Math.abs(res.baseIdyPct - 0.005) < 1e-9);
        assert.equal(res.yeastConversion, 1);
    });

    test('higher temp doubles rate every 15F and lowers yeast', () => {
        const cool = calculateYeastParams({ ambientHrs: 4, coldHrs: 0, tempF: 72, yeastType: 'idy' });
        const warm = calculateYeastParams({ ambientHrs: 4, coldHrs: 0, tempF: 87, yeastType: 'idy' });
        assert.ok(Math.abs(warm.tempMultiplier - 2) < 1e-9);
        assert.ok(warm.baseIdyPct < cool.baseIdyPct);
    });
});

describe('calculateRecipe — direct & yeast types', () => {
    test('direct dough has strictly zero prefYeast (v4 phantom yeast regression)', () => {
        const r = calculateRecipe({ ...DEFAULT_STATE, preferment: 'none' });
        assert.equal(r.prefYeast, 0);
        assert.equal(r.prefFlour, 0);
        assert.equal(r.prefWater, 0);
        assert.equal(r.totalYeast, r.mainYeast);
        assert.equal(r.totalYeast, 2.5);
        assert.equal(r.totalMass, Math.round(500 + 325 + 10 + 0 + 2.5));
    });

    test('yeast type multipliers scale IDY -> ADY (1.25x) -> Fresh (3.0x)', () => {
        const idy = calculateRecipe({ ...DEFAULT_STATE, yeastType: 'idy' });
        const ady = calculateRecipe({ ...DEFAULT_STATE, yeastType: 'ady' });
        const fresh = calculateRecipe({ ...DEFAULT_STATE, yeastType: 'fresh' });
        assert.ok(Math.abs(ady.totalYeast - +(idy.totalYeast * 1.25).toFixed(2)) <= 0.01);
        assert.ok(Math.abs(fresh.totalYeast - +(idy.totalYeast * 3.0).toFixed(2)) <= 0.01);
    });
});

describe('calculateRecipe — biga & poolish', () => {
    test('biga 45% hydration conserves total flour and water', () => {
        const r = calculateRecipe({
            ...DEFAULT_STATE,
            flourPerUnit: 1000,
            hydration: 70,
            preferment: 'biga',
            prefermentPct: 30,
            prefermentTempF: 64,
            prefermentHrs: 16
        });
        assert.equal(r.prefFlour, 300);
        assert.equal(r.prefWater, 135);
        assert.equal(r.prefFlour + r.mainFlour, r.totalFlour);
        assert.equal(r.prefWater + r.mainWater, r.totalWater);
        assert.ok(r.prefYeast >= 0.10);
        assert.ok(r.mainYeast >= 0.10);
    });

    test('poolish 100% caps safely when prefermentPct exceeds available total water', () => {
        const r = calculateRecipe({
            ...DEFAULT_STATE,
            flourPerUnit: 500,
            hydration: 45, // totalWater = 225g
            preferment: 'poolish',
            prefermentPct: 50 // desired = 250g > 225g
        });
        assert.equal(r.poolishCapped, true);
        assert.equal(r.prefFlour, r.totalWater);
        assert.equal(r.prefWater, r.totalWater);
        assert.equal(r.mainWater, 0);
        assert.equal(r.prefFlour + r.mainFlour, r.totalFlour);
        assert.ok(r.warnings.some((w) => w.code === 'poolish_capped'));
    });
});

describe('calculateRecipe — sourdough (Lievito Madre)', () => {
    test('Li.Co.Li. (100% hydration) conserves flour, water, zero commercial yeast, and totalMass', () => {
        const r = calculateRecipe({
            ...DEFAULT_STATE,
            flourPerUnit: 500,
            hydration: 70,
            preferment: 'sourdough',
            starterPct: 20,
            starterHydration: 100
        });
        assert.equal(r.starterWeight, 100);
        assert.equal(r.starterFlour, 50);
        assert.equal(r.starterWater, 50);
        assert.equal(r.mainFlour + r.starterFlour, r.totalFlour);
        assert.equal(r.mainWater + r.starterWater, r.totalWater);
        assert.equal(r.totalYeast, 0);
        assert.equal(r.totalMass, r.mainFlour + r.mainWater + r.starterWeight + r.totalSalt + r.totalOil);
        assert.ok(r.estimatedSourdoughBulkHrs > 0);
    });

    test('Pasta Madre (50% hydration) conserves flour, water, and totalMass', () => {
        const r = calculateRecipe({
            ...DEFAULT_STATE,
            flourPerUnit: 600,
            hydration: 65,
            preferment: 'sourdough',
            starterPct: 25,
            starterHydration: 50
        });
        assert.equal(r.starterWeight, 150);
        assert.equal(r.starterFlour, 100);
        assert.equal(r.starterWater, 50);
        assert.equal(r.mainFlour + r.starterFlour, r.totalFlour);
        assert.equal(r.mainWater + r.starterWater, r.totalWater);
        assert.equal(r.totalYeast, 0);
    });
});

describe('calculateRecipe — flour blend, salamoia, and warnings', () => {
    test('secondary flour blend conserves mainFlour', () => {
        const r = calculateRecipe({
            ...DEFAULT_STATE,
            flourPerUnit: 500,
            preferment: 'biga',
            prefermentPct: 30,
            secondaryFlourType: 'whole_wheat',
            secondaryFlourPct: 20
        });
        assert.equal(r.secondaryFlour, 100);
        assert.equal(r.mainPrimaryFlour + r.mainSecondaryFlour, r.mainFlour);
        assert.ok(r.warnings.some((w) => w.code === 'whole_grain_hydration'));
    });

    test('focaccia generates scaled salamoia brine', () => {
        const r = calculateRecipe({ ...DEFAULT_STATE, style: 'focaccia', flourPerUnit: 500, units: 2 });
        assert.deepEqual(r.salamoia, { oil: 60, water: 60, salt: 8 });
    });

    test('smart warnings trigger on high hydration, long cold retard, warm kitchen, short proof', () => {
        const r = calculateRecipe({
            ...DEFAULT_STATE,
            style: 'classico',
            hydration: 80,
            coldHrs: 48,
            tempF: 85,
            ambientHrs: 2
        });
        const codes = r.warnings.map((w) => w.code);
        assert.ok(codes.includes('high_hydration'));
        assert.ok(codes.includes('long_cold_retard'));
        assert.ok(codes.includes('warm_kitchen'));
        assert.ok(codes.includes('short_preheat_overlap'));
    });
});

describe('calculateWaterTemp (DDT)', () => {
    test('direct dough uses 3-factor DDT formula', () => {
        const res = calculateWaterTemp({
            ddtTargetF: 76,
            tempF: 72,
            flourTempF: 70,
            mixingMethod: 'hand',
            preferment: 'none'
        });
        // 3*76 - 72 - 70 - 2 = 228 - 144 = 84
        assert.equal(res.waterTempF, 84);
        assert.equal(res.warning, null);
    });

    test('pre-ferment uses 4-factor DDT formula and flags ice / too_hot boundaries', () => {
        const bigaRes = calculateWaterTemp({
            ddtTargetF: 76,
            tempF: 72,
            flourTempF: 70,
            mixingMethod: 'spiral',
            preferment: 'biga',
            prefermentTempF: 64
        });
        // 4*76 - 72 - 70 - 64 - 12 = 304 - 218 = 86
        assert.equal(bigaRes.waterTempF, 86);

        const iceRes = calculateWaterTemp({
            ddtTargetF: 70,
            tempF: 88,
            flourTempF: 82,
            mixingMethod: 'planetary',
            preferment: 'none'
        });
        assert.equal(iceRes.warning, 'ice');

        const hotRes = calculateWaterTemp({
            ddtTargetF: 82,
            tempF: 55,
            flourTempF: 55,
            mixingMethod: 'hand',
            preferment: 'none'
        });
        assert.equal(hotRes.warning, 'too_hot');
    });
});
