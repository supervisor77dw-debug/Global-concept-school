import type { CityModule } from '../../types';

const de = {
    learnGoals: [
        "Entwickle eine elegante Haltung und Bewegung.",
        "Steigere dein Energielevel durch gezielte Flows.",
        "Meistere das 'Prestige Slowdown'-Ritual zur Regeneration.",
        "Erhalte KI-gestütztes Feedback zu deiner Ausführung."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/ibiza/800/600",
      duration: "Fortlaufend",
      scope: "Tägliche Workouts, KI-Haltungsanalyse, Musik-Integration"
    }
};

const en = {
    learnGoals: [
        "Develop an elegant posture and movement.",
        "Increase your energy level through targeted flows.",
        "Master the 'Prestige Slowdown' ritual for recovery.",
        "Receive AI-powered feedback on your form."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/ibiza/800/600",
      duration: "Ongoing",
      scope: "Daily Workouts, AI Posture Analysis, Music Integration"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "ibiza",
        city: "Ibiza",
        country: language === 'de' ? "Spanien" : "Spain",
        theme: language === 'de' ? "Prestige Body Design" : "Prestige Body Design",
        coords: { lat: 38.906734, lng: 1.420598 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
