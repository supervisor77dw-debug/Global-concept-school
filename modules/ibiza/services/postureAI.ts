// Mock AI Service for Posture Analysis
export const analyzePosture = async (): Promise<{ score: number, feedback: string }> => {
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockFeedback = [
        "Great alignment, try to keep your shoulders back.",
        "Good form, but watch for a slight forward head posture.",
        "Excellent stability! Your core is engaged.",
        "Try to extend your spine a bit more for a taller posture."
    ];

    return {
        score: Math.floor(Math.random() * (95 - 75 + 1)) + 75, // Random score between 75-95
        feedback: mockFeedback[Math.floor(Math.random() * mockFeedback.length)]
    };
};
