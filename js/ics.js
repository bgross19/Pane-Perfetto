import { STYLES, formatTemp } from './styles.js';

function pad2(n) {
    return String(n).padStart(2, '0');
}

export function formatICSDateUTC(ms) {
    const d = new Date(ms);
    return (
        d.getUTCFullYear() +
        pad2(d.getUTCMonth() + 1) +
        pad2(d.getUTCDate()) +
        'T' +
        pad2(d.getUTCHours()) +
        pad2(d.getUTCMinutes()) +
        pad2(d.getUTCSeconds()) +
        'Z'
    );
}

export function escapeICSText(text = '') {
    return String(text)
        .replace(/\\/g, '\\\\')
        .replace(/\r?\n/g, '\\n')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,');
}

function buildRecipeSummaryText(state, recipe) {
    const styleObj = STYLES[state.style] || STYLES.classico;
    const isIt = state.lang !== 'en';
    const lines = [
        `${isIt ? styleObj.nameIt : styleObj.nameEn} (${state.units} x ${recipe.unitMass}g)`,
        `${isIt ? 'Farina Totale' : 'Total Flour'}: ${recipe.totalFlour}g | ${isIt ? 'Acqua' : 'Water'}: ${recipe.totalWater}g (${recipe.hydration}%) | ${isIt ? 'Sale' : 'Salt'}: ${recipe.totalSalt}g`
    ];
    if (recipe.totalOil > 0) {
        lines.push(`${isIt ? 'Olio EVO' : 'EVOO'}: ${recipe.totalOil}g`);
    }
    if (state.preferment === 'biga' || state.preferment === 'poolish') {
        lines.push(`${state.preferment.toUpperCase()}: ${recipe.prefFlour}g + ${recipe.prefWater}g + ${recipe.prefYeast.toFixed(2)}g`);
    } else if (state.preferment === 'sourdough') {
        lines.push(`${isIt ? 'Lievito Madre' : 'Starter'}: ${recipe.starterWeight}g (${state.starterHydration}%)`);
    } else {
        lines.push(`${isIt ? 'Lievito' : 'Yeast'} (${state.yeastType.toUpperCase()}): ${recipe.totalYeast.toFixed(2)}g`);
    }
    if (state.ddtEnabled) {
        lines.push(`${isIt ? 'Acqua DDT' : 'DDT Water'}: ${formatTemp(recipe.ddt.waterTempF, state.tempUnit)}`);
    }
    return lines.join('\n');
}

/**
 * Generate an RFC 5545 compliant .ics calendar string for the bake timeline.
 */
export function generateICS(schedule, state, recipe) {
    const dtStamp = formatICSDateUTC(Date.now());
    const styleObj = STYLES[state.style] || STYLES.classico;
    const styleLabel = state.lang === 'en' ? styleObj.shortNameEn : styleObj.shortNameIt;
    const recipeSummary = buildRecipeSummaryText(state, recipe);

    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Pane Perfetto//v5.0//IT',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        `X-WR-CALNAME:${escapeICSText(`Pane Perfetto — ${styleLabel}`)}`
    ];

    schedule.steps.forEach((step, idx) => {
        const startUTC = formatICSDateUTC(step.timestampMs);
        const duration = Math.max(15, step.durationMin || 15);
        const endUTC = formatICSDateUTC(step.timestampMs + duration * 60000);
        const uid = `${step.id}-${step.timestampMs}-${idx}@pane-perfetto.local`;
        const desc = idx === 0
            ? `${step.desc}\n\n${recipeSummary}`
            : step.desc;

        lines.push(
            'BEGIN:VEVENT',
            `UID:${uid}`,
            `DTSTAMP:${dtStamp}`,
            `DTSTART:${startUTC}`,
            `DTEND:${endUTC}`,
            `SUMMARY:${escapeICSText(`[Pane Perfetto] ${step.title}`)}`,
            `DESCRIPTION:${escapeICSText(desc)}`,
            'BEGIN:VALARM',
            'TRIGGER:-PT5M',
            'ACTION:DISPLAY',
            `DESCRIPTION:${escapeICSText(step.title)}`,
            'END:VALARM',
            'END:VEVENT'
        );
    });

    lines.push('END:VCALENDAR', '');
    return lines.join('\r\n');
}

export function downloadICS(schedule, state, recipe) {
    const icsContent = generateICS(schedule, state, recipe);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pane-perfetto-${state.style}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
