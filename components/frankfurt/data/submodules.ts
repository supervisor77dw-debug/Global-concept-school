export interface Submodule {
    id: number;
    title: string;
    description: string;
    content: string; // Markdown or simple text
}

const de: Submodule[] = [
    { id: 1, title: "Mindset & Identität", description: "Definiere deine unternehmerische Identität.", content: "Inhalt für Mindset & Identität..." },
    { id: 2, title: "Mini-Businessplan", description: "Erstelle einen klaren Plan für dein Geschäft.", content: "Inhalt für Mini-Businessplan..." },
    { id: 3, title: "Behörden & Formalitäten", description: "Navigiere durch die deutsche Bürokratie.", content: "Inhalt für Behörden & Formalitäten..." },
    { id: 4, title: "Markenidentität", description: "Erschaffe eine Marke, die im Gedächtnis bleibt.", content: "Inhalt für Markenidentität..." },
    { id: 5, title: "Preisstrategie", description: "Setze Preise, die deinen Wert widerspiegeln.", content: "Inhalt für Preisstrategie..." },
    { id: 6, title: "Dienstleistungsangebot", description: "Definiere dein Portfolio.", content: "Inhalt für Dienstleistungsangebot..." },
    { id: 7, title: "Standort & Studio", description: "Wähle den perfekten Ort für dein Business.", content: "Inhalt für Standort & Studio..." },
    { id: 8, title: "Marketing-Grundlagen", description: "Erreiche deine ersten Kunden.", content: "Inhalt für Marketing-Grundlagen..." },
    { id: 9, title: "Finanz-Grundlagen", description: "Verstehe die Zahlen hinter deinem Erfolg.", content: "Inhalt für Finanz-Grundlagen..." },
    { id: 10, title: "Zahlen & Ziele (KPIs)", description: "Mache deinen Erfolg messbar.", content: "Inhalt für KPIs..." },
    { id: 11, title: "Versicherungen & Recht", description: "Sichere dich und dein Unternehmen ab.", content: "Inhalt für Versicherungen & Recht..." },
    { id: 12, title: "Die ersten 100 Tage", description: "Ein Fahrplan für einen erfolgreichen Start.", content: "Inhalt für Die ersten 100 Tage..." },
    { id: 13, title: "Launch-Strategien", description: "Plane deine erfolgreiche Eröffnung.", content: "Inhalt für Launch-Strategien..." },
    { id: 14, title: "Kundenservice & Kundenbindung", description: "Verwandle Kunden in treue Fans.", content: "Inhalt für Kundenservice..." }
];

const en: Submodule[] = [
    { id: 1, title: "Mindset & Identity", description: "Define your entrepreneurial identity.", content: "Content for Mindset & Identity..." },
    { id: 2, title: "Mini Business Plan", description: "Create a clear plan for your business.", content: "Content for Mini Business Plan..." },
    { id: 3, title: "Authorities & Formalities", description: "Navigate German bureaucracy.", content: "Content for Authorities & Formalities..." },
    { id: 4, title: "Brand Identity", description: "Create a memorable brand.", content: "Content for Brand Identity..." },
    { id: 5, title: "Pricing Strategy", description: "Set prices that reflect your value.", content: "Content for Pricing Strategy..." },
    { id: 6, title: "Service Offering", description: "Define your portfolio.", content: "Content for Service Offering..." },
    { id: 7, title: "Location & Studio", description: "Choose the perfect spot for your business.", content: "Content for Location & Studio..." },
    { id: 8, title: "Marketing Basics", description: "Reach your first customers.", content: "Content for Marketing Basics..." },
    { id: 9, title: "Finance Basics", description: "Understand the numbers behind your success.", content: "Content for Finance Basics..." },
    { id: 10, title: "Numbers & Goals (KPIs)", description: "Make your success measurable.", content: "Content for KPIs..." },
    { id: 11, title: "Insurance & Legal", description: "Protect yourself and your business.", content: "Content for Insurance & Legal..." },
    { id: 12, title: "The First 100 Days", description: "A roadmap for a successful start.", content: "Content for The First 100 Days..." },
    { id: 13, title: "Launch Strategies", description: "Plan your successful opening.", content: "Content for Launch Strategies..." },
    { id: 14, title: "Customer Service & Loyalty", description: "Turn customers into loyal fans.", content: "Content for Customer Service..." }
];

const translations = { de, en };

export const getSubmodules = (language: 'de' | 'en'): Submodule[] => {
    return translations[language];
};