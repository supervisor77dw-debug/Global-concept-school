
import type { CityModule } from '../../types';

const de = {
    theme: "Eleganz, Stil & Präsenz",
    learnGoals: [
      "Definiere deine einzigartige persönliche Marke und deinen Stil.",
      "Meistere die Kunst der nonverbalen Kommunikation.",
      "Entwickle eine elegante und wirkungsvolle Präsenz.",
      "Erhalte KI-gestütztes Feedback zu deinen Outfits."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/milan/800/600",
      duration: "14 Tage",
      scope: "KI-Stilanalyse, Lookbook, Quiz"
    }
};

const en = {
    theme: "Elegance, Style & Presence",
    learnGoals: [
      "Define your unique personal brand and style.",
      "Master the art of non-verbal communication.",
      "Develop an elegant and impactful presence.",
      "Receive AI-driven feedback on your outfits."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/milan/800/600",
      duration: "14 Days",
      scope: "AI Style Analysis, Lookbook, Quiz"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "mailand",
        city: "Milan",
        country: language === 'de' ? "Italien" : "Italy",
        theme: t.theme,
        coords: { lat: 45.4642, lng: 9.1900 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};