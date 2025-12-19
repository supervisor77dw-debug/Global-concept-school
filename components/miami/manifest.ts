import type { CityModule } from '../../types';

const de = {
    learnGoals: [
      "Entwickle eine gewinnbringende Social-Media-Strategie.",
      "Plane und erstelle konsistent ansprechende Inhalte.",
      "Analysiere dein Wachstum und deine Interaktion.",
      "Baue und pflege eine Online-Community."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/miami/800/600",
      duration: "4 Wochen",
      scope: "Content-Planer, Analytik, Community Hub"
    }
};

const en = {
    learnGoals: [
      "Develop a winning social media strategy.",
      "Plan and create engaging content consistently.",
      "Analyze your growth and engagement.",
      "Build and nurture an online community."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/miami/800/600",
      duration: "4 Weeks",
      scope: "Content Planner, Analytics, Community Hub"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "miami",
        city: "Miami",
        country: "USA",
        theme: language === 'de' ? "Social Media & Content-Strategie" : "Social Media & Content Strategy",
        coords: { lat: 25.7617, lng: -80.1918 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
