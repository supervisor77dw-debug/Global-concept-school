const baseData = {
  meta: { slug: "bali", titleKey: "modules.bali.title", category: "mindset", isRequired: true },
  core: {
    themes12: [
      "awareness_calm", "self_reflection", "emotional_healing", "confidence_motivation",
      "vision_goals", "mindset_leadership", "selflove_care", "presence_confidence",
      "self_healing", "discipline_balance", "perfectionism_balance", "creativity_radiance"
    ],
    model4D: ["bewusstwerden", "loslassen", "führung", "schöpfung"]
  },
  production: {
    aura: "prestige", palette: ["white", "sand", "champagne", "grey"],
    voice: "calm_authentic_no_pathos", camera: "slow_zoom", transitions: ["fade_to_white", "fade_to_light"]
  },
  coaching: {
    modes: ["live", "book", "voice", "aiCoach"],
    storage: { encrypted: true, retainMonths: 12 },
    tags: ["perfectionism", "self_worth", "boundaries", "vision", "balance"],
    guides: [
      { "topic":"perfectionism", "method":"CBT", "aiPromptKey":"coach.guides.perfectionism" },
      { "topic":"boundaries", "method":"schema", "aiPromptKey":"coach.guides.boundaries" },
      { "topic":"self_worth", "method":"self_compassion", "aiPromptKey":"coach.guides.self_worth" },
      { "topic":"vision", "method":"logotherapy", "aiPromptKey":"coach.guides.vision" },
      { "topic":"balance", "method":"somatic_polyvagal", "aiPromptKey":"coach.guides.balance" }
    ],
    closingQuestionKey: "coach.closing",
    affirmationsKeyset: "coach.affirms"
  },
  journal: { daily: true, successBook: true, summaryAtDays: [7, 14, 30] },
  social: {
    dailyDrop: true, shareFrame: "white-gold", hashtags: ["#MyBaliMoment", "#PrestigeParis"],
    hallOfFame: { anonymized: true, badge: "lotus" }
  },
  voice: {
    persona: "nicole",
    frequencies: ["F1","F2","F3","F4"],
    emotionTags: ["Calm","Empower","Reflect","Guide","Soften"],
    silentMoments: { "enabled": true, "minSec": 5, "maxSec": 10 },
    endingScriptKey: "voice.nicole.closure"
  },
  audio: {
    recording: { "format":"wav", "rate":"48k", "bit":"24" },
    labeling: { "levels":["E1","E2","E3","E4","E5"], "minQualityScore":4.5,
      "filenamePattern":"VoiceNicole_[F]_[Emotion]_[Topic]_Session[NN]_[ID].wav"
    },
    retentionMonths: 12,
    storageRegion:"EU"
  },
  training: {
    layers:["L1_core","L2_emotion","L3_context","L4_frequency"],
    unitLengthSec:[3,10],
    dbFields:[ "voiceUnitPath","emotionTag","frequencyField","topic","transcriptText","duration","energyScore" ]
  },
  hitl: {
    weeklySamples: 15,
    reviewMetrics:["Authenticity","Warmth","Leadership","FrequencyMatch","Presence"],
    minScores: { "Authenticity":4.6, "EmpathyRate":0.85, "EthicalConsistency":1.0, "PRS":0.75 },
    roles:["VoiceSupervisor","EmotionReviewer","TechOperator","DataCurator","EthicsGuardian"],
    ethicsScan: { "enabled": true, "sensitiveTerms": true }
  }
};

const de = {
    ...baseData,
    videos: {
        groups: [[1,7],[8,15],[16,23],[24,28]],
        items: [
            { "idx": 1, "theme": "awareness_calm", "title": "Die Kunst der Präsenz", "tone": "prestige_aura", "goal": "Im Hier und Jetzt ankommen" },
            { "idx": 2, "theme": "awareness_calm", "title": "Atmung als Anker", "tone": "prestige_aura", "goal": "Innere Ruhe finden" },
            { "idx": 3, "theme": "self_reflection", "title": "Der innere Kritiker", "tone": "prestige_aura", "goal": "Selbstsabotage erkennen" },
            { "idx": 4, "theme": "self_reflection", "title": "Werte & Überzeugungen", "tone": "prestige_aura", "goal": "Den eigenen Kompass finden" },
            { "idx": 5, "theme": "emotional_healing", "title": "Emotionen als Wegweiser", "tone": "prestige_aura", "goal": "Gefühle annehmen" },
            { "idx": 6, "theme": "emotional_healing", "title": "Vergangenes loslassen", "tone": "prestige_aura", "goal": "Alte Wunden heilen" },
            { "idx": 7, "theme": "confidence_motivation", "title": "Stärken anerkennen", "tone": "prestige_aura", "goal": "Selbstvertrauen aufbauen" },
            { "idx": 8, "theme": "confidence_motivation", "title": "Intrinsische Motivation", "tone": "prestige_aura", "goal": "Die innere Antriebskraft finden" },
            { "idx": 9, "theme": "vision_goals", "title": "Die Macht der Vision", "tone": "prestige_aura", "goal": "Ein klares Zukunftsbild malen" },
            { "idx": 10, "theme": "vision_goals", "title": "Ziele richtig setzen", "tone": "prestige_aura", "goal": "Vom Traum zum Plan" },
            { "idx": 11, "theme": "mindset_leadership", "title": "Growth Mindset", "tone": "prestige_aura", "goal": "Wachstum als Lebensprinzip" },
            { "idx": 12, "theme": "mindset_leadership", "title": "Selbstführung", "tone": "prestige_aura", "goal": "Das eigene Leben gestalten" },
            { "idx": 13, "theme": "selflove_care", "title": "Radikale Selbstliebe", "tone": "prestige_aura", "goal": "Sich selbst an erste Stelle setzen" },
            { "idx": 14, "theme": "selflove_care", "title": "Grenzen setzen", "tone": "prestige_aura", "goal": "Die eigene Energie schützen" },
            { "idx": 15, "theme": "presence_confidence", "title": "Verkörperte Präsenz", "tone": "prestige_aura", "goal": "Souveränität ausstrahlen" },
            { "idx": 16, "theme": "presence_confidence", "title": "Die Stimme der Sicherheit", "tone": "prestige_aura", "goal": "Klar und überzeugend kommunizieren" },
            { "idx": 17, "theme": "self_healing", "title": "Der Körper als Kompass", "tone": "prestige_aura", "goal": "Auf die eigene Intuition hören" },
            { "idx": 18, "theme": "self_healing", "title": "Resilienz aufbauen", "tone": "prestige_aura", "goal": "Gestärkt aus Krisen hervorgehen" },
            { "idx": 19, "theme": "discipline_balance", "title": "Die Eleganz der Disziplin", "tone": "prestige_aura", "goal": "Freiheit durch Struktur" },
            { "idx": 20, "theme": "discipline_balance", "title": "Work-Life-Flow", "tone": "prestige_aura", "goal": "Balance neu definieren" },
            { "idx": 21, "theme": "perfectionism_balance", "title": "Perfektionismus loslassen", "tone": "prestige_aura", "goal": "Exzellenz statt Perfektion" },
            { "idx": 22, "theme": "perfectionism_balance", "title": "Die Kunst des Genug", "tone": "prestige_aura", "goal": "Zufriedenheit im Prozess finden" },
            { "idx": 23, "theme": "creativity_radiance", "title": "Kreativität entfesseln", "tone": "prestige_aura", "goal": "Die innere Schöpferkraft wecken" },
            { "idx": 24, "theme": "creativity_radiance", "title": "Ausstrahlung & Charisma", "tone": "prestige_aura", "goal": "Von innen nach außen leuchten" },
            { "idx": 25, "theme": "awareness_calm", "title": "Integrität & Manifestation", "tone": "prestige_aura", "goal": "Die Vision in die Realität bringen" },
            { "idx": 26, "theme": "self_reflection", "title": "Fortschritt feiern", "tone": "prestige_aura", "goal": "Erfolge anerkennen und integrieren" },
            { "idx": 27, "theme": "emotional_healing", "title": "Der nächste Horizont", "tone": "prestige_aura", "goal": "Die Reise geht weiter" },
            { "idx": 28, "theme": "confidence_motivation", "title": "Abschluss & Ausblick", "tone": "prestige_aura", "goal": "Den Weg der Transformation ehren" }
        ]
    }
};

const en = {
    ...baseData,
    videos: {
        groups: [[1,7],[8,15],[16,23],[24,28]],
        items: [
            { "idx": 1, "theme": "awareness_calm", "title": "The Art of Presence", "tone": "prestige_aura", "goal": "Arrive in the here and now" },
            { "idx": 2, "theme": "awareness_calm", "title": "Breath as an Anchor", "tone": "prestige_aura", "goal": "Find inner peace" },
            { "idx": 3, "theme": "self_reflection", "title": "The Inner Critic", "tone": "prestige_aura", "goal": "Recognize self-sabotage" },
            { "idx": 4, "theme": "self_reflection", "title": "Values & Beliefs", "tone": "prestige_aura", "goal": "Find your own compass" },
            { "idx": 5, "theme": "emotional_healing", "title": "Emotions as Guides", "tone": "prestige_aura", "goal": "Accept your feelings" },
            { "idx": 6, "theme": "emotional_healing", "title": "Letting Go of the Past", "tone": "prestige_aura", "goal": "Heal old wounds" },
            { "idx": 7, "theme": "confidence_motivation", "title": "Acknowledging Strengths", "tone": "prestige_aura", "goal": "Build self-confidence" },
            { "idx": 8, "theme": "confidence_motivation", "title": "Intrinsic Motivation", "tone": "prestige_aura", "goal": "Find your inner drive" },
            { "idx": 9, "theme": "vision_goals", "title": "The Power of Vision", "tone": "prestige_aura", "goal": "Paint a clear picture of the future" },
            { "idx": 10, "theme": "vision_goals", "title": "Setting Goals Correctly", "tone": "prestige_aura", "goal": "From dream to plan" },
            { "idx": 11, "theme": "mindset_leadership", "title": "Growth Mindset", "tone": "prestige_aura", "goal": "Growth as a life principle" },
            { "idx": 12, "theme": "mindset_leadership", "title": "Self-Leadership", "tone": "prestige_aura", "goal": "Design your own life" },
            { "idx": 13, "theme": "selflove_care", "title": "Radical Self-Love", "tone": "prestige_aura", "goal": "Put yourself first" },
            { "idx": 14, "theme": "selflove_care", "title": "Setting Boundaries", "tone": "prestige_aura", "goal": "Protect your own energy" },
            { "idx": 15, "theme": "presence_confidence", "title": "Embodied Presence", "tone": "prestige_aura", "goal": "Radiate sovereignty" },
            { "idx": 16, "theme": "presence_confidence", "title": "The Voice of Confidence", "tone": "prestige_aura", "goal": "Communicate clearly and convincingly" },
            { "idx": 17, "theme": "self_healing", "title": "The Body as a Compass", "tone": "prestige_aura", "goal": "Listen to your intuition" },
            { "idx": 18, "theme": "self_healing", "title": "Building Resilience", "tone": "prestige_aura", "goal": "Emerge stronger from crises" },
            { "idx": 19, "theme": "discipline_balance", "title": "The Elegance of Discipline", "tone": "prestige_aura", "goal": "Freedom through structure" },
            { "idx": 20, "theme": "discipline_balance", "title": "Work-Life Flow", "tone": "prestige_aura", "goal": "Redefine balance" },
            { "idx": 21, "theme": "perfectionism_balance", "title": "Letting Go of Perfectionism", "tone": "prestige_aura", "goal": "Excellence over perfection" },
            { "idx": 22, "theme": "perfectionism_balance", "title": "The Art of Enough", "tone": "prestige_aura", "goal": "Find satisfaction in the process" },
            { "idx": 23, "theme": "creativity_radiance", "title": "Unleashing Creativity", "tone": "prestige_aura", "goal": "Awaken your inner creator" },
            { "idx": 24, "theme": "creativity_radiance", "title": "Radiance & Charisma", "tone": "prestige_aura", "goal": "Shine from the inside out" },
            { "idx": 25, "theme": "awareness_calm", "title": "Integrity & Manifestation", "tone": "prestige_aura", "goal": "Bring the vision to reality" },
            { "idx": 26, "theme": "self_reflection", "title": "Celebrating Progress", "tone": "prestige_aura", "goal": "Acknowledge and integrate achievements" },
            { "idx": 27, "theme": "emotional_healing", "title": "The Next Horizon", "tone": "prestige_aura", "goal": "The journey continues" },
            { "idx": 28, "theme": "confidence_motivation", "title": "Conclusion & Outlook", "tone": "prestige_aura", "goal": "Honor the path of transformation" }
        ]
    }
};

export const baliData = { de, en };