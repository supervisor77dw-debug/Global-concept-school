
export const getEQAnalysis = async (answers: number[]): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI processing

    // Mock analysis result
    return {
        "Self-Awareness": Math.random() * 100,
        "Self-Regulation": Math.random() * 100,
        "Motivation": Math.random() * 100,
        "Empathy": Math.random() * 100,
        "Social Skills": Math.random() * 100
    };
};
