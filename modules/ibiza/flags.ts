// Feature flags for the Ibiza module
export const flags = {
    ibiza: {
        // Bonus Features
        soundAndMoodSwitch: false, // Wearables integration
        snapshotModePro: false,
        leaderboardElite: false,
        lifestyleRewards: false,
        sunsetImmersion: true, // Can be enabled by default
        shop: true, // Enable for demo purposes
        retreats: false,

        // Premium Level-Up Features (all off by default)
        premium: {
            scanPro3D: false,
            privateCoach: false,
            reportsDeluxe: false,
            globalSpotlight: false,
            retreatExperience: false,
        },

        // Nice-to-have Features
        wearablesSync: false,
        prestigeCameraMode: false,
        communitySpace: false,
    }
};
