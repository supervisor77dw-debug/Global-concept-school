import type { CityModule } from '../../types';

const de = {
    learnGoals: [
      "Entdecke deinen einzigartigen Marken-Archetyp.",
      "Meistere die Kunst des überzeugenden Storytellings.",
      "Generiere kraftvolle Skripte mit KI.",
      "Erstelle einen Visions-Film für deine Marke."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/la/800/600",
      duration: "3 Wochen",
      scope: "Archetypen-Analyse, KI-Skripting, Showcase"
    }
};

const en = {
    learnGoals: [
      "Discover your unique brand archetype.",
      "Master the art of compelling storytelling.",
      "Generate powerful scripts with AI.",
      "Create a vision movie for your brand."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/la/800/600",
      duration: "3 Weeks",
      scope: "Archetype Analysis, AI Scriptwriting, Showcase"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "los-angeles",
        city: "Los Angeles",
        country: "USA",
        theme: language === 'de' ? "Storytelling & Bühnenpräsenz" : "Storytelling & Stage Presence",
        coords: { lat: 34.0522, lng: -118.2437 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
