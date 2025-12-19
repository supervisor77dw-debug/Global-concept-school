import type { ScannedItem } from '../types';

export const scanFoodItem = async (base64Image: string): Promise<ScannedItem> => {
    // Simulate network delay and AI processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockItems = [
        { name: 'Organic Matcha Powder', grade: 'A', feedback: 'Excellent source of antioxidants. Great for focus.', calories: 10 },
        { name: 'Instant Ramen Noodles', grade: 'D', feedback: 'High in sodium and processed ingredients. Limit consumption.', calories: 350 },
        { name: 'Edamame Beans', grade: 'A', feedback: 'Great source of plant-based protein and fiber.', calories: 120 },
        { name: 'White Bread', grade: 'C', feedback: 'High glycemic index, low in nutrients. Choose whole grain instead.', calories: 80 },
    ] as const;

    const randomItem = mockItems[Math.floor(Math.random() * mockItems.length)];

    return {
        id: new Date().toISOString(),
        imageUrl: 'https://picsum.photos/seed/scan-item/200',
        ...randomItem,
    };
};
