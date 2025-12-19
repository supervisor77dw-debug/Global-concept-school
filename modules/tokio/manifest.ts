
import type { CityModule } from '../../types';

const de = {
    learnGoals: [
        "Entwickle ein tiefes Verständnis für Langlebigkeit und Ernährung.",
        "Meistere die Kunst der ausgewogenen Mahlzeiten mit dem KI-Komponisten.",
        "Identifiziere sofort gesunde Lebensmittel mit dem KI-Scanner.",
        "Erlerne Rituale für Energie und Konzentration."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/tokio/800/600",
      duration: "3 Wochen",
      scope: "KI-Ernährungsplanung, Lebensmittel-Scanner, Kognitive Rituale"
    }
};

const en = {
    learnGoals: [
        "Develop a deep understanding of longevity and nutrition.",
        "Master the art of balanced meals with the AI composer.",
        "Instantly identify healthy foods with the AI scanner.",
        "Learn rituals for energy and focus."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/tokio/800/600",
      duration: "3 Weeks",
      scope: "AI Nutrition Planning, Food Scanner, Cognitive Rituals"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "tokio",
        city: "Tokio",
        country: "Japan",
        theme: language === 'de' ? "Biohacking & Langlebigkeit" : "Biohacking & Longevity",
        coords: { lat: 35.6895, lng: 139.6917 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
