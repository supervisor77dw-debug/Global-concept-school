import type { CityModule } from '../../types';

const de = {
    learnGoals: [
      "Baue ein internationales Netzwerk von Kontakten auf.",
      "Meistere die Kunst der professionellen Diplomatie.",
      "Nutze KI für Networking und Kommunikation.",
      "Erhalte Zugang zu exklusiven Events und Kreisen."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/brussels/800/600",
      duration: "Laufend",
      scope: "Elite-Pass, Networking Circles, KI-Suite"
    }
};

const en = {
    learnGoals: [
      "Build an international network of contacts.",
      "Master the art of professional diplomacy.",
      "Leverage AI for networking and communication.",
      "Gain access to exclusive events and circles."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/brussels/800/600",
      duration: "Ongoing",
      scope: "Elite Passport, Networking Circles, AI Suite"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "brussels",
        city: "Brussels",
        country: language === 'de' ? "Belgien" : "Belgium",
        theme: language === 'de' ? "Globales Networking & Diplomatie" : "Global Networking & Diplomacy",
        coords: { lat: 50.8503, lng: 4.3517 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
