import type { CityModule, BaliVideo, BaliPIQ, BaliIdentity, BaliProof } from '../../types';
import { baliData } from './data';

const de = {
    theme: "Mindset, Selbstwert & Vision",
    learnGoals: [
      "Steigere deinen Selbstwert und dein Selbstvertrauen.",
      "Entwickle eine klare Vision für deine Zukunft.",
      "Meistere tägliche Rituale für mentale Stärke.",
      "Erstelle ein persönliches Vision Board."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/bali/800/600",
      duration: "30 Tage",
      scope: "Tägliche Impulse, Journaling, Vision Board"
    },
    dailyImpulses: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, quote: `Zitat für Tag ${i+1}`, microTask: `Mikro-Aufgabe für Tag ${i+1}` })),
    challenges: [
        { id: 'share_vision', titleKey: 'bali.challenges.share_vision.title', descriptionKey: 'bali.challenges.share_vision.description' },
        { id: 'meditate_7_days', titleKey: 'bali.challenges.meditate_7_days.title', descriptionKey: 'bali.challenges.meditate_7_days.description' },
    ],
    rituals: {
        meditations: [{id: 'm1', type: 'meditation' as const, title: 'Morgen-Dankbarkeit', duration: '10 min'}],
        breathwork: [{id: 'b1', type: 'breathing' as const, title: 'Box-Atmung', duration: '5 min'}],
        microYoga: [{id: 'y1', type: 'yoga' as const, title: 'Morgen-Dehnung', duration: '15 min'}],
        soundJourneys: [{id: 's1', type: 'sound' as const, title: 'Ruhige Wellen', duration: '20 min'}],
    }
};

const en = {
    theme: "Mindset, Self-Worth & Vision",
    learnGoals: [
      "Increase your self-worth and self-confidence.",
      "Develop a clear vision for your future.",
      "Master daily rituals for mental strength.",
      "Create a personal vision board."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/bali/800/600",
      duration: "30 Days",
      scope: "Daily Impulses, Journaling, Vision Board"
    },
     dailyImpulses: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, quote: `Quote for day ${i+1}`, microTask: `Micro-task for day ${i+1}` })),
      challenges: [
          { id: 'share_vision', titleKey: 'bali.challenges.share_vision.title', descriptionKey: 'bali.challenges.share_vision.description' },
          { id: 'meditate_7_days', titleKey: 'bali.challenges.meditate_7_days.title', descriptionKey: 'bali.challenges.meditate_7_days.description' },
      ],
      rituals: {
          meditations: [{id: 'm1', type: 'meditation' as const, title: 'Morning Gratitude', duration: '10 min'}],
          breathwork: [{id: 'b1', type: 'breathing' as const, title: 'Box Breathing', duration: '5 min'}],
          microYoga: [{id: 'y1', type: 'yoga' as const, title: 'Morning Stretch', duration: '15 min'}],
          soundJourneys: [{id: 's1', type: 'sound' as const, title: 'Calm Waves', duration: '20 min'}],
      }
};

const translations = { de, en };

const piqDetails: BaliPIQ = {
    unlockCondition: "moduleCompleted",
    questions: 40,
    levels: [
        { nameKey: "piq.level.basicAwareness", min: 0, max: 119 },
        { nameKey: "piq.level.consciousIntel", min: 120, max: 159 },
        { nameKey: "piq.level.prestigeVision", min: 160, max: 200 }
    ],
    structure: [
        { phase: "I", titleKey: "piq.phase.analyticalClarity", range: [1, 10] },
        { phase: "II", titleKey: "piq.phase.emotionalPerception", range: [11, 20] },
        { phase: "III", titleKey: "piq.phase.intuitiveReasoning", range: [21, 30] },
        { phase: "IV", titleKey: "piq.phase.strategicVision", range: [31, 40] }
    ],
    scoring: { scale: [1, 5], max: 200 },
    bankRef: "strapi.piq.bali",
    pdfExport: true,
    reportTitleKey: "piq.report.title",
    reportSubtitleKey: "piq.report.subtitle",
    ui: { theme: "white-gold", softSound: true }
};

const identityDetails: BaliIdentity = {
    color: "deep_green",
    frequencyHz: 528,
    musicStyleTags: ["Calm", "Emotional Clarity", "Inner Balance"],
    psychMessageKey: "bali.identity.message"
};

const proofDetails: BaliProof = {
    homework: { journalDays: 7, minWords: 250 },
    theoryQuiz: { items: 20, passPercent: 80 },
    eq: { enabled: true, score0to100: true },
    certificate: { wallet: true, pdf: true, qr: true },
    passportIntegration: true
};

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    const data = baliData[language];

    // Map videos to the expected format and translate titles
    const getWeek = (idx: number) => {
        const groupBoundaries = baliData.de.videos.groups.flat(); // e.g., [[1,7],[8,15]] -> [1,7,8,15]
        if (idx >= groupBoundaries[0] && idx <= groupBoundaries[1]) return 1;
        if (idx >= groupBoundaries[2] && idx <= groupBoundaries[3]) return 2;
        if (idx >= groupBoundaries[4] && idx <= groupBoundaries[5]) return 3;
        if (idx >= groupBoundaries[6] && idx <= groupBoundaries[7]) return 4;
        return 0;
    };

    const videoItems: BaliVideo[] = data.videos.items.map(v => ({
        id: `v${v.idx}`,
        week: getWeek(v.idx),
        title: v.title,
        idx: v.idx,
        theme: v.theme,
        titleKey: `bali.videos.v${v.idx}.title`,
        tone: v.tone,
        goalKey: `bali.videos.v${v.idx}.goal`,
    }));

    return {
        id: "bali",
        city: "Bali",
        country: "Indonesia",
        theme: t.theme,
        coords: { lat: -8.409518, lng: 115.188919 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
        baliDetails: {
          timeline: { days: 30 },
          dailyImpulses: t.dailyImpulses,
          challenges: t.challenges,
          rituals: t.rituals,
          assessment: {
              quiz: { passPercent: 80, items: 20 }
          },
          // Merging new data from data.ts
          meta: data.meta,
          core: data.core,
          production: data.production,
          coaching: data.coaching,
          journal: data.journal,
          social: data.social,
          voice: data.voice,
          audio: data.audio,
          training: data.training,
          hitl: data.hitl,
          videos: {
              groups: data.videos.groups.map((g, i) => ({ title: `Woche ${i + 1}` })),
              items: videoItems,
          },
          piq: piqDetails,
          identity: identityDetails,
          proof: proofDetails,
        },
    };
};