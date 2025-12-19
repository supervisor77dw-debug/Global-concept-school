
import type { CityModule } from '../../types';

const de = {
    theme: "Dubai – Scaling & Leadership",
    learnGoals: [
      "Entwickle die Denkweise und Identität einer erfolgreichen Unternehmerin.",
      "Baue ein A-Player-Team mit professionellem Recruiting auf.",
      "Implementiere skalierbare Systeme für CRM, Finanzen und Betrieb.",
      "Meistere die Finanzplanung und steigere die Rentabilität.",
      "Erstelle einen überzeugenden Wachstumsplan für die Expansion."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/dubai/800/600",
      duration: "6 Wochen",
      scope: "Business Scaling, Team Leadership, System Implementation"
    }
};

const en = {
    theme: "Dubai – Scaling & Leadership",
    learnGoals: [
        "Develop the mindset and identity of a successful entrepreneur.",
        "Build an A-player team with professional recruiting.",
        "Implement scalable systems for CRM, finance, and operations.",
        "Master financial planning and increase profitability.",
        "Create a compelling growth plan for expansion."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/dubai/800/600",
      duration: "6 Weeks",
      scope: "Business Scaling, Team Leadership, System Implementation"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "dubai",
        city: "Dubai",
        country: "VAE",
        theme: t.theme,
        coords: { lat: 25.276987, lng: 55.296249 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
