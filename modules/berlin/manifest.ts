import type { CityModule } from '../../types';

const de = {
    theme: "Business Foundation & Deutscher Markt",
    learnGoals: [
      "Erstelle einen soliden Geschäftsplan.",
      "Verstehe die Grundlagen der Preisgestaltung.",
      "Lerne die wichtigsten KPIs für dein Geschäft.",
      "Erhalte Einblicke in den deutschen Beauty-Markt."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/berlin/800/600",
      duration: "4 Wochen",
      scope: "Businessplan, KPI-Cockpit, Preisstrategie"
    }
};

const en = {
    theme: "Business Foundation & German Market",
    learnGoals: [
      "Create a solid business plan.",
      "Understand the basics of pricing strategy.",
      "Learn the most important KPIs for your business.",
      "Gain insights into the German beauty market."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/berlin/800/600",
      duration: "4 Weeks",
      scope: "Business Plan, KPI Cockpit, Pricing Strategy"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "berlin",
        city: "Berlin",
        country: "Germany",
        theme: t.theme,
        coords: { lat: 52.5200, lng: 13.4050 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
