import type { CityModule } from '../../types';

const de = {
    theme: "Zürich – Finance Excellence",
    learnGoals: [
      "Entwickle ein starkes Finanz-Mindset und baue Ängste ab.",
      "Meistere die Liquiditätsplanung mit einem Multi-Konten-System.",
      "Triff sichere Investitionsentscheidungen durch Simulation.",
      "Baue systematisch Rücklagen auf und plane für Wachstum.",
      "Erreiche finanzielle Klarheit und Unabhängigkeit."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/zuerich/800/600",
      duration: "4 Wochen",
      scope: "KPI-Dashboard, Konten-Planer, Investment-Simulation"
    }
};

const en = {
    theme: "Zürich – Finance Excellence",
    learnGoals: [
        "Develop a strong financial mindset and reduce anxiety.",
        "Master liquidity planning with a multi-account system.",
        "Make confident investment decisions through simulation.",
        "Systematically build reserves and plan for growth.",
        "Achieve financial clarity and independence."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/zuerich/800/600",
      duration: "4 Weeks",
      scope: "KPI Dashboard, Account Planner, Investment Simulation"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "zuerich",
        city: "Zürich",
        country: language === 'de' ? "Schweiz" : "Switzerland",
        theme: t.theme,
        coords: { lat: 47.3769, lng: 8.5417 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};