import React from 'react';

// --- GENERIC TYPES ---
export type ModuleId = string;
export interface IconProps { className?: string; }
export interface Badge { id: string; title: string; icon: React.FC<IconProps>; }
export interface Homework { text: string; files: string[]; complete: boolean; }
export interface Impulse { id: number; text: string; }
export interface Ritual { id: number; text: string; total: number; }
export interface QuizQuestion { q: string; choices: string[]; correctIndex: number; }

// --- MODULE-SPECIFIC TYPES & PROGRESS ---

// Bali
export interface JournalEntry { id: string; date: string; type: 'text' | 'audio' | 'video'; content: string; }
export interface VisionBoardImage { id: string; url: string; isAi: boolean; }
export interface CoachingSession { id: string; date: string; type: 'live' | 'voice' | 'ai' | 'book'; transcript: string; highlights: string[]; followUps: string[]; audioUrl?: string; }
export interface BaliProgress {
  onboardingComplete: boolean;
  goals: string[];
  baselineTest: Record<string, number>;
  completedImpulseDays: number[];
  streak: number;
  lastImpulseDate: string;
  completedLibraryContentIds: string[];
  journalEntries: JournalEntry[];
  visionBoard: { images: VisionBoardImage[]; };
  badges: string[];
  level: 'bronze' | 'silver' | 'gold';
  eq_flow_results?: any;
  coachingSessions: CoachingSession[];
  piqScore?: number;
  piqLevelKey?: string;
}
export type BaliRitualCategory = 'meditations' | 'breathwork' | 'microYoga' | 'soundJourneys';
export interface BaliVideo {
    id: string;
    week: number;
    title: string;
    idx: number;
    theme: string;
    titleKey: string;
    tone: string;
    goalKey: string;
}

// Bali P.I.Q. Types
export interface BaliPIQLevel { nameKey: string; min: number; max: number; }
export interface BaliPIQPhase { phase: string; titleKey: string; range: readonly [number, number]; }
export interface BaliPIQ {
  unlockCondition: string;
  questions: number;
  levels: BaliPIQLevel[];
  structure: BaliPIQPhase[];
  scoring: { scale: readonly [number, number]; max: number; };
  bankRef: string;
  pdfExport: boolean;
  reportTitleKey: string;
  reportSubtitleKey: string;
  ui: { theme: string; softSound: boolean; };
}
export interface BaliIdentity { color: string; frequencyHz: number; musicStyleTags: string[]; psychMessageKey: string; }
export interface BaliProof {
  homework: { journalDays: number; minWords: number; };
  theoryQuiz: { items: number; passPercent: number; };
  eq: { enabled: boolean; score0to100: boolean; };
  certificate: { wallet: boolean; pdf: boolean; qr: boolean; };
  passportIntegration: boolean;
}


// Mailand
export interface MailandProgress {
    onboardingComplete: boolean;
    looks: { id: string; imageUrl: string; feedback: string; score: number; isNew: boolean; }[];
    quizCompleted: boolean;
    badges: string[];
}

// Kapstadt
export type LibraryContentType = 'meditation' | 'breathing' | 'yoga' | 'sound' | 'journaling-prompt' | 'photo' | 'video' | 'editing';
export interface LibraryContent { id: string; type: LibraryContentType; title: string; duration: string; }
export interface MediaAsset { id: string; url: string; type: 'photo' | 'video'; mode: 'self' | 'pmu' | 'room' | 'reel'; createdAt: string; isEdited?: boolean; }
export interface KapstadtProgress {
    onboardingComplete: boolean;
    goals: string[];
    baselinePhotos: { selfie: string | null; work: string | null };
    mediaAssets: MediaAsset[];
    assignments: Record<string, 'pending' | 'submitted' | 'in_review' | 'passed'>;
    quizCompleted: boolean;
    badges: string[];
}

// Los Angeles
export type Archetype = 'The Visionary' | 'The Maverick' | 'The Luminary' | 'The Icon';
export interface StoryScript { id: string; createdAt: string; prompt: string; type: 'Blockbuster' | 'Indie Drama' | 'Motivational Speech'; title: string; logline: string; scene: string; camera: string; soundtrack: string; }
export interface VisionMovie { id: string; visionText: string; style: 'Hollywood Glamour' | 'Business CEO' | 'Luxury Lifestyle'; script: string; createdAt: string; }
export interface LosAngelesProgress {
    onboardingComplete: boolean;
    archetype: Archetype | null;
    scripts: StoryScript[];
    visionMovies: VisionMovie[];
    awards: string[];
    badges: string[];
}

// Brussels
export interface BrusselsProgress {
    onboardingComplete: boolean;
    passportProgress: number;
    assignments: any;
    networkingCallsAttended: number;
    eventApplications: any[];
    badges: string[];
}

// Miami
export interface MiamiProgress {
    onboardingComplete: boolean;
    planner: any[];
    libraryCompleted: string[];
    posts: any[];
    communityEngagementScore: number;
    badges: string[];
}

// New York
export type ConnectorLevel = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Freedom Icon';
export interface GeneratedContact { name: string; company: string; role: string; reason: string; }
export interface PitchPractice { id: string; type: 'elevator' | 'keynote'; score: number; feedback: string; createdAt: string; }
export interface NewYorkProgress {
    onboardingComplete: boolean;
    connectorLevel: ConnectorLevel;
    connectionsMade: GeneratedContact[];
    introsSent: number;
    pitchesPracticed: PitchPractice[];
    evidencePack: { submitted: boolean };
    badges: string[];
    awardUnlocked: boolean;
}

// Warsaw
export interface WarsawProgress {
    onboardingComplete: boolean;
    riteProgress: number;
    labSubmissions: any[];
    galaRSVP: boolean;
    badges: string[];
}

// Ibiza
export type IbizaLevel = "beginner" | "intermediate" | "advanced";
export type IbizaGoal = "fat_loss" | "posture" | "energy" | "youthful";
export type IbizaSetting = "home" | "home_equipment" | "office" | "pilates_yoga" | "gym" | "outdoor";
export interface IbizaPlanPrefs { level: IbizaLevel; goals: IbizaGoal[]; }
// FIX: Added missing IbizaWorkoutCategory type definition. It should be a union of string literals based on its usage in WorkoutCard.tsx.
export type IbizaWorkoutCategory = 'energy' | 'elegance' | 'stress_release';
export interface IbizaWorkout { id: string; title: string; category: IbizaWorkoutCategory; durationMin: number; structure: ["warmup", "main", "cooldown", "slowdown"]; musicTags: string[]; equipment?: string[]; setting: IbizaSetting[]; }
export interface IbizaProgress {
    onboardingComplete: boolean;
    preferences: IbizaPlanPrefs | null;
    dailyChoice: IbizaSetting | null;
    homework: Homework[];
    challenges: string[];
    energyScore: number;
    postureScore: number;
    flexibilityLog: IbizaSetting[];
    badges: string[];
}

// Tokio
export type TokioGoal = 'energy' | 'detox' | 'focus' | 'longevity';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export interface TokioOnboardingPrefs { goals: TokioGoal[]; dietaryRestrictions: string[]; }
export interface Recipe { id: string; name: string; mealType: MealType; calories: number; prepTime: string; ingredients: string[]; instructions: string[]; imageUrl: string; }
export interface ScannedItem { id: string; name: string; grade: 'A' | 'B' | 'C' | 'D' | 'F'; feedback: string; calories: number; imageUrl: string; }
export interface TokioProgress {
  onboardingComplete: boolean;
  preferences: TokioOnboardingPrefs | null;
  dailyWaterIntake: number; // in ml
  mealsLogged: { date: string; recipeId: string }[];
  scannedItems: ScannedItem[];
  badges: string[];
}

// Berlin
export interface BerlinProgress {
    onboardingComplete: boolean;
    kpis: { revenue: number, clients: number, profit: number };
    pricingStrategy: { basePrice: number, packages: any[] };
    businessPlanStatus: 'pending' | 'complete';
    badges: string[];
    addon?: any; // For the addon pack
}

// Frankfurt SV addon
export interface ServiceStep { id:string; title:string; checklist:string[]; notes?:string }
export interface ServicePlan { steps:ServiceStep[]; lastReview?:string; gaps?:string[] }
export type LoyaltyTier = "classic"|"vip"|"diamond";
export interface LoyaltyState { points:number; tier:LoyaltyTier; streakDays:number }
export interface CommsTemplate { id:string; channel:"whatsapp"|"email"|"social"; tone:"herzlich"|"professionell"|"exklusiv"; body:string }
export interface ComplaintCase { id:string; scenario:string; recordingUrl?:string; score?:number; feedback?:string }
export interface PrestigeKPIIndex { score:number; details:{ kpi:string; value:number; weight:number }[] }
export interface FrankfurtSVProgress {
    kpiIndex: PrestigeKPIIndex;
    loyalty: LoyaltyState;
    serviceChecklists: Record<string, boolean[]>; // key: stepId, value: checked items
    complaintSims: ComplaintCase[];
}

// Frankfurt
export interface FrankfurtKeyState { total: number; submodulesDone: number[]; hasGoldKey: boolean; }
export type FrankfurtAssignmentId = 'business_plan' | 'brand_identity' | 'pricing_calc';
export interface FrankfurtAssignment { id: FrankfurtAssignmentId; status: 'pending' | 'submitted' | 'passed'; fileUrl?: string; }
export interface FrankfurtProgress {
    onboardingComplete: boolean;
    keyState: FrankfurtKeyState;
    assignments: Record<string, FrankfurtAssignment>;
    badges: string[];
    sv?: FrankfurtSVProgress;
}


// Dubai
export type DubaiChapter = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type DubaiLessonType = 'video' | 'checklist' | 'template';
export interface DubaiLesson { id: string; chapter: DubaiChapter; type: DubaiLessonType; title: string; done: boolean; }
export interface DubaiKPI { employees: number; revenuePerEmployee: number; rebookRate: number; occupancy: number; newClients: number; }
export interface DubaiBreakEvenInput { fixed: number; variablePerService: number; pricePerService: number; employees: number; }
export interface DubaiCertificate { name: string; award: "Future CEO Beauty Business"; date: string; eliteCard?: boolean; }
export type DubaiAssignmentId = 'org_plan' | 'team_chart' | 'loyalty_program' | 'growth_pitch';
export interface DubaiAssignment { id: DubaiAssignmentId; status: 'pending' | 'submitted' | 'passed'; fileUrl?: string; }
export interface DubaiProgress {
    onboardingComplete: boolean;
    lessonsCompleted: string[]; // array of lesson ids
    assignments: Record<string, DubaiAssignment>;
    kpis: DubaiKPI;
    quizCompleted: boolean;
    badges: string[];
}

// Zürich
export type ZurichFinanceLevel = 'Bronze' | 'Silver' | 'Gold' | 'Finance Crown';
export type ZurichAssignmentId = 'setup_accounts' | 'create_plan' | 'run_simulation';
export interface ZurichKPI { cashflow: number; savingsRate: number; reserves: number; investRate: number; }
export interface ZurichAccountRule { id: string; bucket: "tax" | "reserves" | "invest" | "ops" | "private"; percent: number; }
export interface ZurichSimulation { id: string; scenario: "device" | "marketing" | "hire"; amount: number; durationMonths: number; result: { liquidityDelta: number; roiEstimate: number }; }
export interface ZurichCertificate { name: string; date: string; crown?: boolean; roadmapImageUrl?: string; }
export interface ZurichAssignment { id: ZurichAssignmentId; status: 'pending' | 'submitted' | 'passed'; fileUrl?: string; }
export interface ZurichProgress {
    onboardingComplete: boolean;
    level: ZurichFinanceLevel;
    kpis: ZurichKPI;
    accountRules: ZurichAccountRule[];
    simulations: ZurichSimulation[];
    assignments: Record<string, ZurichAssignment>;
    quizCompleted: boolean;
    badges: string[];
}


// --- AGGREGATED PROGRESS TYPE ---

export interface ModuleProgress {
  passed: boolean;
  impulsesDone: number[];
  ritualsDone: Record<number, number>;
  homework: Homework;
  quizAnswers?: Record<number, number>;
  quizScore?: number;
  baliProgress?: BaliProgress;
  mailandProgress?: MailandProgress;
  kapstadtProgress?: KapstadtProgress;
  ibizaProgress?: IbizaProgress;
  tokioProgress?: TokioProgress;
  newYorkProgress?: NewYorkProgress;
  losAngelesProgress?: LosAngelesProgress;
  brusselsProgress?: BrusselsProgress;
  miamiProgress?: MiamiProgress;
  warsawProgress?: WarsawProgress;
  dubaiProgress?: DubaiProgress;
  zuerichProgress?: ZurichProgress;
  berlinProgress?: BerlinProgress;
  frankfurtProgress?: FrankfurtProgress;
}

// --- CITY MODULE INTERFACE ---

export interface CityModule {
  id: ModuleId;
  city: string;
  country: string;
  theme: string;
  coords: { lat: number; lng: number };
  learnGoals: string[];
  overview: {
    heroImage: string;
    duration: string;
    scope: string;
  };
  impulses: Impulse[];
  rituals: Ritual[];
  quiz: QuizQuestion[];
  // Optional specific details
  baliDetails?: {
    timeline: { days: number };
    dailyImpulses: { day: number; quote: string; microTask: string }[];
    challenges: { id: string; titleKey: string, descriptionKey: string }[];
    rituals: Record<BaliRitualCategory, LibraryContent[]>;
    videos: {
        groups: { title: string }[];
        items: BaliVideo[];
    };
    assessment: {
        quiz: { passPercent: number, items: number }
    };
    // New fields from prompt
    meta?: { slug: string; titleKey: string; category: string; isRequired: boolean };
    core?: {
        themes12: string[];
        model4D: string[];
    };
    production?: {
        aura: string;
        palette: string[];
        voice: string;
        camera: string;
        transitions: string[];
    };
    coaching?: {
        modes: string[];
        storage: { encrypted: boolean; retainMonths: number };
        tags: string[];
        guides?: { topic: string; method: string; aiPromptKey: string }[];
        closingQuestionKey?: string;
        affirmationsKeyset?: string;
    };
    journal?: { daily: boolean; successBook: boolean; summaryAtDays: number[] };
    social?: {
        dailyDrop: boolean;
        shareFrame: string;
        hashtags: string[];
        hallOfFame: { anonymized: boolean; badge: string };
    };
    voice?: {
        persona: string;
        frequencies: string[];
        emotionTags: string[];
        silentMoments: { enabled: boolean; minSec: number; maxSec: number; };
        endingScriptKey: string;
    };
    audio?: {
        recording: { format: string; rate: string; bit: string; };
        labeling: { levels: string[]; minQualityScore: number; filenamePattern: string; };
        retentionMonths: number;
        storageRegion: string;
    };
    training?: {
        layers: string[];
        unitLengthSec: number[];
        dbFields: string[];
    };
    hitl?: {
        weeklySamples: number;
        reviewMetrics: string[];
        minScores: Record<string, number>;
        roles: string[];
        ethicsScan: { enabled: boolean; sensitiveTerms: boolean; };
    };
    piq?: BaliPIQ;
    identity?: BaliIdentity;
    proof?: BaliProof;
  };
  kapstadtDetails?: {
    libraryContent: LibraryContent[];
  };
}