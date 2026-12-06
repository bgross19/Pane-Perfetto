import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_STATE } from '../js/styles.js';
import { calculateRecipe } from '../js/calculator.js';
import { generateSchedule } from '../js/schedule.js';
import { generateICS, escapeICSText } from '../js/ics.js';

describe('ICS Calendar Export', () => {
    test('escapes special RFC 5545 characters properly', () => {
        assert.equal(escapeICSText('A, B; C\\D\nE'), 'A\\, B\\; C\\\\D\\nE');
    });

    test('produces valid RFC 5545 VCALENDAR with CRLF endings and matching VEVENT count', () => {
        const state = { ...DEFAULT_STATE, style: 'focaccia', lang: 'en', preferment: 'poolish' };
        const recipe = calculateRecipe(state);
        const schedule = generateSchedule(state, recipe, new Date('2026-12-06T08:00:00Z'));
        const ics = generateICS(schedule, state, recipe);

        assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
        assert.ok(ics.includes('\r\nEND:VCALENDAR\r\n'));
        assert.ok(!/(?<!\r)\n/.test(ics), 'Expected strict CRLF line endings');

        const eventCount = (ics.match(/BEGIN:VEVENT/g) || []).length;
        const alarmCount = (ics.match(/BEGIN:VALARM/g) || []).length;
        assert.equal(eventCount, schedule.steps.length);
        assert.equal(alarmCount, schedule.steps.length);
        assert.ok(ics.includes('TRIGGER:-PT5M'));
        assert.ok(ics.includes('Total Flour:'));
    });
});
