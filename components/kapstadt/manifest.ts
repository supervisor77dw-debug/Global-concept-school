
import type { CityModule } from '../../types';

const de = {
    theme: "Content Creation & Visuelles Branding",
    learnGoals: [
      "Meistere professionelle Foto- und Videografie mit deinem Handy.",
      "Lerne High-End-Bearbeitungstechniken.",
      "Baue eine visuell beeindruckende und kohärente Marke auf.",
      "Erstelle ein professionelles Portfolio (Lookbook)."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/capetown/800/600",
      duration: "4 Wochen",
      scope: "Tutorials, Aufgaben, Portfolio-Aufbau"
    },
    kapstadtDetails: {
        // FIX: Used `as const` to assert literal types for the 'type' property.
        // This prevents TypeScript from widening the type to `string`, ensuring it matches
        // the more specific `LibraryContentType` expected by the `CityModule` type.
        libraryContent: [
            // FIX: Changed id from number to string to match LibraryContent type
            {"id": "1", "title": "Licht meisterhaft einsetzen", "type": "photo" as const, "duration": "25 min"},
            // FIX: Changed id from number to string to match LibraryContent type
            {"id": "2", "title": "Reel-Übergänge 101", "type": "video" as const, "duration": "18 min"},
            // FIX: Changed id from number to string to match LibraryContent type
            {"id": "3", "title": "Farbkorrektur für einen stimmigen Feed", "type": "editing" as const, "duration": "30 min"}
        ]
    }
};

const en = {
    theme: "Content Creation & Visual Branding",
    learnGoals: [
      "Master professional photography and videography with your phone.",
      "Learn high-end editing techniques.",
      "Build a visually stunning and cohesive brand.",
      "Create a professional portfolio (lookbook)."
    ],
    overview: {
      heroImage: "https://picsum.photos/seed/capetown/800/600",
      duration: "4 Weeks",
      scope: "Tutorials, Assignments, Portfolio Building"
    },
    kapstadtDetails: {
        // FIX: Used `as const` to assert literal types for the 'type' property.
        // This prevents TypeScript from widening the type to `string`, ensuring it matches
        // the more specific `LibraryContentType` expected by the `CityModule` type.
        libraryContent: [
            // FIX: Changed id from number to string to match LibraryContent type
            {"id": "1", "title": "Mastering Light", "type": "photo" as const, "duration": "25 min"},
            // FIX: Changed id from number to string to match LibraryContent type
            {"id": "2", "title": "Reel Transitions 101", "type": "video" as const, "duration": "18 min"},
            // FIX: Changed id from number to string to match LibraryContent type
            {"id": "3", "title": "Color Grading for a Cohesive Feed", "type": "editing" as const, "duration": "30 min"}
        ]
    }
};

const translations = { de, en };

export const getManifest = (language: 'de' | 'en'): CityModule => {
    const t = translations[language];
    return {
        id: "kapstadt",
        city: "Cape Town",
        country: language === 'de' ? "Südafrika" : "South Africa",
        theme: t.theme,
        coords: { lat: -33.9249, lng: 18.4241 },
        learnGoals: t.learnGoals,
        overview: t.overview,
        impulses: [],
        rituals: [],
        quiz: [],
        kapstadtDetails: t.kapstadtDetails,
    };
};