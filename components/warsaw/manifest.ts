import type { CityModule } from '../../types';

const de = {
    learnGoals: [
      "Entfessle deine innere Stärke und durchbrich limitierende Glaubenssätze.",
      "Entwickle dein einzigartiges Empowerment-Symbol.",
      "Erstelle einen überzeugenden Visions-Film deiner Zukunft.",
      "Meistere deine Stimme und Präsenz in der Spiegel-Session."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/warsaw/800/600",
      duration: "Transformative Reise",
      scope: "KI-Symbol-Generierung, Spiegel-Session, Visions-Film"
    }
};

const en = {
    learnGoals: [
      "Unleash your inner strength and break limiting beliefs.",
      "Develop your unique Empowerment Symbol.",
      "Create a compelling Vision Movie of your future.",
      "Master your voice and presence in the Mirror Session."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/warsaw/800/600",
      duration: "Transformative Journey",
      scope: "AI Symbol Generation, Mirror Session, Vision Movie"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "warsaw",
        city: "Warsaw",
        country: language === 'de' ? "Polen" : "Poland",
        theme: "Empowered Woman",
        coords: { lat: 52.2297, lng: 21.0122 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
