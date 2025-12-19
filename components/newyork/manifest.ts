import type { CityModule } from '../../types';

const de = {
    learnGoals: [
      "Werde zum Meister-Networker und baue globale Verbindungen auf.",
      "Perfektioniere deinen Elevator Pitch und deine Keynote.",
      "Nutze KI-Tools für Vorstellungen und Follow-ups.",
      "Erreiche den 'Freedom Icon'-Status durch greifbare Ergebnisse."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/ny/800/600",
      duration: "Leistungsbasiert",
      scope: "KI-Connector-Map, Pitch-Studio, Event-Builder"
    }
};

const en = {
    learnGoals: [
      "Become a master networker and build global connections.",
      "Perfect your elevator pitch and keynote speech.",
      "Leverage AI tools for introductions and follow-ups.",
      "Achieve 'Freedom Icon' status through tangible results."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/ny/800/600",
      duration: "Performance-Based",
      scope: "AI Connector Map, Pitch Studio, Event Builder"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "new-york",
        city: "New York",
        country: "USA",
        theme: language === 'de' ? "Networking & Events" : "Networking & Events",
        coords: { lat: 40.7128, lng: -74.0060 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
