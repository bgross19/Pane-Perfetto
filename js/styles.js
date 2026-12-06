export const STYLES = {
    classico: {
        id: 'classico',
        icon: '🍞',
        nameIt: 'Pane Classico (Filone / Pagnotta)',
        nameEn: 'Pane Classico (Artisan Loaf)',
        shortNameIt: 'Pane Classico',
        shortNameEn: 'Pane Classico',
        subIt: 'Filone / Pagnotta in Ghisa',
        subEn: 'Artisan Loaf / Dutch Oven',
        hydration: 65,
        flourPerUnit: 500,
        units: 1,
        saltPct: 2.0,
        oilPct: 0,
        ambientHrs: 4,
        coldHrs: 0,
        preheatMin: 45,
        bakeDurationMin: 42,
        coolMin: 60,
        unitLabelIt: 'Pagnotta',
        unitLabelEn: 'Loaf',
        unitLabelPluralIt: 'Pagnotte',
        unitLabelPluralEn: 'Loaves',
        flourRecIt: 'Farina: Tipo 0 / Tipo 1 (W260–280, 12% prot.)',
        flourRecEn: 'Flour: Tipo 0 / Bread Flour (W260–280, 12% prot.)',
        bakeTempF: 450,
        bakeTempBadgeIt: '450°F (230°C) • Ghisa',
        bakeTempBadgeEn: '450°F (230°C) • Dutch Oven',
        bakeTagIt: 'Pentola in Ghisa (Dutch Oven)',
        bakeTagEn: 'Cast Iron Dutch Oven',
        internalTempIt: '208°F (98°C)',
        internalTempEn: '208°F (98°C)',
        descIt: 'Equilibrio classico tra crosta croccante caramellata e mollica ben sviluppata. Ideale per cottura in pentola di ghisa preriscaldata a 450°F (230°C).',
        descEn: 'Classic balance between a shattering caramelized crust and structured open crumb. Ideal for baking in a preheated 450°F (230°C) cast iron Dutch oven.',
        guideIt: [
            '<strong>1. Preriscaldamento (45 min prima):</strong> Inserisci la pentola in ghisa (Dutch Oven) chiusa nel forno a <strong>450°F (230°C)</strong>.',
            '<strong>2. Incisione (Taglio):</strong> Ribalta la pagnotta su carta forno, incidi a 45° con lametta (<em>lame</em>) per guidare lo sviluppo in forno.',
            '<strong>3. Cottura Coperta (20 min):</strong> Inforna con coperchio chiuso a 450°F (230°C) per intrappolare il vapore endogeno e massimizzare l\'<em>oven spring</em>.',
            '<strong>4. Cottura Scoperta (20–25 min):</strong> Rimuovi il coperchio (abbassa a 425°F / 220°C se scurisce troppo) fino a crosta bruno-dorata profonda. Raffredda su griglia per 1 ora.'
        ],
        guideEn: [
            '<strong>1. Preheat (45 min prior):</strong> Place your covered cast iron Dutch oven inside the oven at <strong>450°F (230°C)</strong>.',
            '<strong>2. Score:</strong> Turn the proofed loaf onto parchment and score at a 45° angle with a razor lame to direct oven spring.',
            '<strong>3. Bake Covered (20 min):</strong> Bake with the lid on at 450°F (230°C) to trap steam and maximize gelatinization and expansion.',
            '<strong>4. Bake Uncovered (20–25 min):</strong> Remove lid (reduce to 425°F / 220°C if browning rapidly) until deep mahogany. Cool on a wire rack for 1 hour.'
        ]
    },
    ciabatta: {
        id: 'ciabatta',
        icon: '🥖',
        nameIt: 'Ciabatta ad Alta Idratazione',
        nameEn: 'High-Hydration Ciabatta',
        shortNameIt: 'Ciabatta',
        shortNameEn: 'Ciabatta',
        subIt: 'Alta idratazione, grandi alveoli',
        subEn: 'High hydration, open crumb',
        hydration: 80,
        flourPerUnit: 250,
        units: 2,
        saltPct: 2.1,
        oilPct: 0,
        ambientHrs: 4,
        coldHrs: 0,
        preheatMin: 45,
        bakeDurationMin: 27,
        coolMin: 60,
        unitLabelIt: 'Ciabatta',
        unitLabelEn: 'Slipper Loaf',
        unitLabelPluralIt: 'Ciabatte',
        unitLabelPluralEn: 'Slipper Loaves',
        flourRecIt: 'Farina: Tipo 0 Forte / Manitoba (W320+, 13.5% prot.)',
        flourRecEn: 'Flour: High-Gluten / Tipo 0 Strong (W320+, 13.5% prot.)',
        bakeTempF: 475,
        bakeTempBadgeIt: '475°F (245°C) • Pietra + Vapore',
        bakeTempBadgeEn: '475°F (245°C) • Stone + Steam',
        bakeTagIt: 'Pietra Refrattaria / Acciaio + Vapore',
        bakeTagEn: 'Baking Stone / Steel + Steam',
        internalTempIt: '210°F (99°C)',
        internalTempEn: '210°F (99°C)',
        descIt: 'Impasto estremo all\'80% di idratazione: richiede pieghe in ciotola (coil folds) delicate e uno staglio su abbondante semola senza sgonfiare gli alveoli.',
        descEn: '80% high-hydration dough: relies on gentle coil folds to build a strong gluten network and careful dividing onto semolina without degassing the alveoli.',
        guideIt: [
            '<strong>1. Pietra e Vapore (45 min prima):</strong> Preriscalda pietra refrattaria o piastra d\'acciaio a <strong>475°F (245°C)</strong> con un pentolino metallico sul fondo.',
            '<strong>2. Staglio delicato:</strong> Rovescia l\'impasto sul banco infarinato con semola rimacinata; dividi in rettangoli con tarocco senza mai schiacciare i gas.',
            '<strong>3. Infornata con Vapore (12 min):</strong> Trasferisci su pala, inforna e versa acqua bollente nel pentolino per generare vapore immediato.',
            '<strong>4. Asciugatura (12–15 min):</strong> Rimuovi il vapore, abbassa a <strong>440°F (225°C)</strong> e termina fino a crosta sottile, leggera e super croccante.'
        ],
        guideEn: [
            '<strong>1. Stone &amp; Steam Setup (45 min prior):</strong> Preheat baking stone or steel at <strong>475°F (245°C)</strong> with a heavy metal steam pan on the lower rack.',
            '<strong>2. Gentle Handling:</strong> Tip dough onto a generously floured/semolina surface; divide into rectangles with a bench scraper without compressing gas pockets.',
            '<strong>3. Steam Bake (12 min):</strong> Slide onto stone and pour boiling water into the steam tray to create immediate oven humidity.',
            '<strong>4. Crisp &amp; Vent (12–15 min):</strong> Vent oven, reduce to <strong>440°F (225°C)</strong>, and bake until light, hollow, and crisp.'
        ]
    },
    focaccia: {
        id: 'focaccia',
        icon: '🫒',
        nameIt: 'Focaccia Tradizionale in Teglia',
        nameEn: 'Traditional Pan Focaccia',
        shortNameIt: 'Focaccia',
        shortNameEn: 'Focaccia',
        subIt: 'Con Olio EVO & Salamoia',
        subEn: 'With EVOO & Brine Emulsion',
        hydration: 75,
        flourPerUnit: 500,
        units: 1,
        saltPct: 2.2,
        oilPct: 5.0,
        ambientHrs: 5,
        coldHrs: 0,
        preheatMin: 30,
        bakeDurationMin: 22,
        coolMin: 20,
        unitLabelIt: 'Teglia',
        unitLabelEn: 'Pan',
        unitLabelPluralIt: 'Teglie',
        unitLabelPluralEn: 'Pans',
        flourRecIt: 'Farina: Tipo 0 (W260–290, 12–12.5% prot.)',
        flourRecEn: 'Flour: Tipo 0 / Bread + AP Blend (12% prot.)',
        bakeTempF: 450,
        bakeTempBadgeIt: '450°F (230°C) • Teglia Oliata',
        bakeTempBadgeEn: '450°F (230°C) • Oiled Pan',
        bakeTagIt: 'Teglia in Ferro Blu / Alluminio',
        bakeTagEn: 'Oiled Metal Sheet Pan',
        internalTempIt: '203°F (95°C)',
        internalTempEn: '203°F (95°C)',
        descIt: 'Soffice all\'interno e croccante alla base grazie all\'Olio EVO nell\'impasto e alla caratteristica salamoia versata nei buchi prima di infornare.',
        descEn: 'Pillowy interior and fried-crisp base driven by Extra Virgin Olive Oil in the dough and classic salt-water-oil salamoia pooled into the dimples.',
        guideIt: [
            '<strong>1. Stesura in Teglia:</strong> Ungi generosamente la teglia con Olio EVO. Stendi l\'impasto con i polpastrelli e lascia lievitare coperto.',
            '<strong>2. I Buchi e la Salamoia:</strong> Preriscalda a <strong>450°F (230°C)</strong>. Emulsiona acqua tiepida, olio EVO e sale; versala sull\'impasto e affonda le dita verticalmente fino al fondo della teglia.',
            '<strong>3. Cottura Parte Bassa (12 min):</strong> Inforna sul ripiano basso per garantire una base dorata e croccante.',
            '<strong>4. Doratura Superiore (8–10 min):</strong> Sposta a metà forno fino a doratura ambrata sulle bolle superficiali.'
        ],
        guideEn: [
            '<strong>1. Pan Proof:</strong> Coat pan generously with EVOO. Stretch dough gently toward corners and proof until bubbly.',
            '<strong>2. Dimpling &amp; Salamoia:</strong> Preheat to <strong>450°F (230°C)</strong>. Whisk warm water, EVOO, and flaky salt; pour over dough and press fingers straight down to the pan floor.',
            '<strong>3. Bottom Rack Sear (12 min):</strong> Start on the bottom rack to crisp the olive-oil crust underneath.',
            '<strong>4. Top Golden Finish (8–10 min):</strong> Move to middle/upper rack until dimpled peaks turn deep golden brown.'
        ]
    },
    pizza: {
        id: 'pizza',
        icon: '🍕',
        nameIt: 'Pizza (Napoletana / Classica)',
        nameEn: 'Artisan Pizza (Napoletana / Classica)',
        shortNameIt: 'Pizza',
        shortNameEn: 'Pizza',
        subIt: 'Panetti da ~260g, alta temp.',
        subEn: '~260g dough balls, high heat',
        hydration: 62,
        flourPerUnit: 160,
        units: 4,
        saltPct: 2.5,
        oilPct: 0,
        ambientHrs: 6,
        coldHrs: 24,
        preheatMin: 45,
        bakeDurationMin: 15,
        coolMin: 0,
        unitLabelIt: 'Panetto',
        unitLabelEn: 'Dough Ball',
        unitLabelPluralIt: 'Panetti',
        unitLabelPluralEn: 'Dough Balls',
        flourRecIt: 'Farina: Tipo 00 (W280–310, 12.5% prot.)',
        flourRecEn: 'Flour: Tipo 00 Pizza Flour (W280–310, 12.5% prot.)',
        bakeTempF: 850,
        bakeTempBadgeIt: '850°F (455°C) Ooni / 550°F Acciaio',
        bakeTempBadgeEn: '850°F (455°C) Ooni / 550°F Steel',
        bakeTagIt: 'Forno Pizza (Ooni) o Acciaio',
        bakeTagEn: 'Pizza Oven (Ooni) or Baking Steel',
        internalTempIt: 'Cornicione alveolato',
        internalTempEn: 'Blistered open rim (cornicione)',
        descIt: 'Calibrata su panetti singoli da ~260g (160g farina cad.). L\'idratazione al 62–65% garantisce stendibilità ottimale senza strappi e cornicione maculato ad alta temperatura.',
        descEn: 'Calibrated to ~260g individual dough balls (160g flour each). 62–65% hydration ensures clean extensibility on the peel and leopard-spotted blistering at high heat.',
        guideIt: [
            '<strong>1. Temperatura Pietra:</strong> In forno dedicato (es. Ooni), porta il centro della pietra a <strong>800°F–850°F (430°C–455°C)</strong>; in forno casalingo preriscalda piastra in acciaio al massimo (550°F / 290°C) + Grill.',
            '<strong>2. Stesura (Slap &amp; Fold):</strong> Stendi il panetto a temperatura ambiente dal centro verso l\'esterno, preservando 1.5 cm di gas nel <em>cornicione</em>.',
            '<strong>3. Condimento Rapido:</strong> Pomodoro San Marzano schiacciato a mano, fior di latte ben scolato, basilico e filo d\'olio.',
            '<strong>4. Cottura Lampo:</strong> <strong>60–90 secondi</strong> in forno pizza ruotando ogni 20 sec (oppure 4–5 min su acciaio in forno domestico).'
        ],
        guideEn: [
            '<strong>1. Deck Temperature:</strong> In an outdoor pizza oven (e.g., Ooni), bring center stone to <strong>800°F–850°F (430°C–455°C)</strong>; for home ovens, preheat Baking Steel at max (550°F / 290°C) + Broiler.',
            '<strong>2. Open the Dough:</strong> Press gas from center outward on semolina/flour, preserving a 1.5 cm inflated rim (<em>cornicione</em>).',
            '<strong>3. Top Lightly:</strong> Crushed San Marzano tomatoes, drained fior di latte mozzarella, fresh basil, and EVOO drizzle.',
            '<strong>4. Flash Bake:</strong> <strong>60–90 seconds</strong> in high-heat oven turning every 20s (or 4–5 min on home Baking Steel).'
        ]
    }
};

export const FLOUR_BLEND_TYPES = {
    none: {
        id: 'none',
        labelIt: 'Nessun taglio (100% Farina Base)',
        labelEn: 'Single Flour (100% Base Flour)',
        shortIt: 'Farina Base',
        shortEn: 'Base Flour',
        noteIt: '',
        noteEn: ''
    },
    whole_wheat: {
        id: 'whole_wheat',
        labelIt: 'Farina Integrale',
        labelEn: 'Whole Wheat',
        shortIt: 'Integrale',
        shortEn: 'Whole Wheat',
        noteIt: 'Assorbe più acqua: valuta +3–5% di idratazione.',
        noteEn: 'Absorbs more water: consider +3–5% hydration.'
    },
    semola: {
        id: 'semola',
        labelIt: 'Semola Rimacinata di Grano Duro',
        labelEn: 'Fine Durum Semolina (Semola)',
        shortIt: 'Semola Rimacinata',
        shortEn: 'Semola',
        noteIt: 'Dona crosta dorata, profumo di grano duro e croccantezza.',
        noteEn: 'Adds golden hue, nutty durum aroma, and crisp crust.'
    },
    tipo1: {
        id: 'tipo1',
        labelIt: 'Tipo 1 / Tipo 2 Macinata a Pietra',
        labelEn: 'Stone-Ground Tipo 1 / High-Extraction',
        shortIt: 'Tipo 1 Pietra',
        shortEn: 'Tipo 1 Stone-Ground',
        noteIt: 'Complesso profilo aromatico mantenendo ottima estensibilità.',
        noteEn: 'Complex nutty flavor while preserving high extensibility.'
    },
    rye: {
        id: 'rye',
        labelIt: 'Farina di Segale',
        labelEn: 'Rye Flour',
        shortIt: 'Segale',
        shortEn: 'Rye',
        noteIt: 'Ricca di pentosani ed enzimi: accelera la fermentazione e trattiene l\'umidità.',
        noteEn: 'High enzymatic & pentosan content: speeds fermentation and retains moisture.'
    }
};

export const MIXING_FRICTION_F = {
    hand: 2,
    spiral: 12,
    planetary: 18
};

export const DEFAULT_STATE = {
    lang: 'it',
    tempUnit: 'F',
    style: 'classico',
    flourPerUnit: 500,
    units: 1,
    hydration: 65,
    saltPct: 2.0,
    oilPct: 0,
    secondaryFlourType: 'none',
    secondaryFlourPct: 0,
    preferment: 'none',
    prefermentPct: 30,
    prefermentTempF: 64,
    prefermentHrs: 16,
    starterPct: 20,
    starterHydration: 100,
    ambientHrs: 4,
    coldHrs: 0,
    tempF: 72,
    yeastType: 'idy',
    scheduleMode: 'start',
    ddtEnabled: true,
    ddtTargetF: 76,
    flourTempF: 70,
    mixingMethod: 'hand'
};

export function fToC(f) {
    return +((f - 32) * 5 / 9).toFixed(1);
}

export function cToF(c) {
    return Math.round((c * 9 / 5) + 32);
}

export function formatTemp(tempF, unit = 'F') {
    const roundedF = Math.round(tempF);
    const c = fToC(roundedF);
    return unit === 'C'
        ? `${c}°C (${roundedF}°F)`
        : `${roundedF}°F (${c}°C)`;
}

export function formatTempShort(tempF, unit = 'F') {
    const roundedF = Math.round(tempF);
    return unit === 'C' ? `${fToC(roundedF)}°C` : `${roundedF}°F`;
}
