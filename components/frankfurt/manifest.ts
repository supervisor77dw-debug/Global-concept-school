
import type { CityModule } from '../../types';

const de = {
    theme: "Frankfurt – Business Start",
    learnGoals: [
      "Gründe dein Beauty-Business rechtssicher in Deutschland.",
      "Erstelle einen professionellen Mini-Businessplan.",
      "Entwickle eine klare Markenidentität und Preisstrategie.",
      "Meistere die notwendigen Formalitäten und Behördenwege.",
      "Erhalte deinen 'Business License Key' als Abschlusszertifikat."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/frankfurt/800/600",
      duration: "6 Wochen",
      scope: "11 Untermodule, Business-Tools, KPI-Cockpit, Zertifizierung"
    }
};

const en = {
    theme: "Frankfurt – Business Start",
    learnGoals: [
      "Legally establish your beauty business in Germany.",
      "Create a professional mini-business plan.",
      "Develop a clear brand identity and pricing strategy.",
      "Master the necessary formalities and administrative procedures.",
      "Receive your 'Business License Key' as a final certificate."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/frankfurt/800/600",
      duration: "6 Weeks",
      scope: "11 Submodules, Business Tools, KPI Cockpit, Certification"
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "frankfurt",
        city: "Frankfurt",
        country: "Germany",
        theme: t.theme,
        coords: { lat: 50.1109, lng: 8.6821 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
    };
};
