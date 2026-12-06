import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_STATE } from '../js/styles.js';
import { calculateRecipe } from '../js/calculator.js';
import { generateSchedule } from '../js/schedule.js';

describe('generateSchedule', () => {
    test('forward schedule starts at anchorDate when direct dough is selected', () => {
        const state = { ...DEFAULT_STATE, style: 'classico', ambientHrs: 4, coldHrs: 0, preferment: 'none', scheduleMode: 'start' };
        const recipe = calculateRecipe(state);
        const anchor = new Date('2026-12-06T09:00:00');
        const schedule = generateSchedule(state, recipe, anchor);

        assert.equal(schedule.startMs, anchor.getTime());
        assert.equal(schedule.steps[0].id, 'step-mix');
        assert.equal(schedule.steps[0].timestampMs, anchor.getTime());
        assert.equal(schedule.steps[schedule.steps.length - 1].id, 'step-cool');
    });

    test('reverse scheduleMode ("end") finishes baking at exact anchorDate', () => {
        const state = { ...DEFAULT_STATE, style: 'pizza', ambientHrs: 6, coldHrs: 24, preferment: 'biga', prefermentHrs: 16, scheduleMode: 'end' };
        const recipe = calculateRecipe(state);
        const targetFinish = new Date('2026-12-07T19:00:00');
        const schedule = generateSchedule(state, recipe, targetFinish);

        assert.equal(schedule.bakeFinishMs, targetFinish.getTime());
        assert.equal(schedule.steps[0].id, 'step-preferment');
        assert.ok(schedule.steps[0].timestampMs < targetFinish.getTime());

        // Pizza shape step must report exact recipe.unitMass
        const shapeStep = schedule.steps.find((s) => s.id === 'step-shape');
        assert.ok(shapeStep.desc.includes(`${recipe.unitMass}g`));
    });

    test('short ambient proof keeps steps strictly chronologically sorted (preheat before shape)', () => {
        const state = { ...DEFAULT_STATE, style: 'classico', ambientHrs: 2, coldHrs: 0, preferment: 'none' };
        const recipe = calculateRecipe(state);
        const schedule = generateSchedule(state, recipe, new Date('2026-12-06T10:00:00'));

        for (let i = 1; i < schedule.steps.length; i += 1) {
            assert.ok(
                schedule.steps[i].timestampMs >= schedule.steps[i - 1].timestampMs,
                `Step ${schedule.steps[i].id} out of chronological order`
            );
        }
        const preheatIdx = schedule.steps.findIndex((s) => s.id === 'step-preheat');
        const shapeIdx = schedule.steps.findIndex((s) => s.id === 'step-shape');
        assert.ok(preheatIdx < shapeIdx);
    });

    test('sourdough includes starter refresh step and supports EN translation', () => {
        const state = { ...DEFAULT_STATE, lang: 'en', preferment: 'sourdough', starterHydration: 100 };
        const recipe = calculateRecipe(state);
        const schedule = generateSchedule(state, recipe, new Date('2026-12-06T08:00:00'));

        assert.equal(schedule.steps[0].id, 'step-starter-refresh');
        assert.ok(schedule.steps[0].title.includes('Refresh'));
        assert.ok(schedule.steps.some((s) => s.title.includes('Score & Bake')));
    });
});
