
import type { TokioOnboardingPrefs, Recipe } from '../types';

let cachedRecipes: Recipe[] | null = null;

async function fetchRecipes(): Promise<Recipe[]> {
    if (cachedRecipes) {
        return cachedRecipes;
    }
    try {
        const response = await fetch('/modules/tokio/data/recipes.json');
        if (!response.ok) {
            console.error("Failed to fetch recipes data:", response.statusText);
            return [];
        }
        const data: Recipe[] = await response.json();
        cachedRecipes = data;
        return data;
    } catch (error) {
        console.error("Error fetching or parsing recipes.json:", error);
        return [];
    }
}

export const getMealPlan = async (prefs: TokioOnboardingPrefs): Promise<Recipe[]> => {
    const allRecipes = await fetchRecipes();
    if (allRecipes.length === 0) return [];

    // Simple mock logic: pick one of each meal type randomly
    const breakfast = allRecipes.filter(r => r.mealType === 'breakfast');
    const lunch = allRecipes.filter(r => r.mealType === 'lunch');
    const dinner = allRecipes.filter(r => r.mealType === 'dinner');
    const snack = allRecipes.filter(r => r.mealType === 'snack');
    
    const plan: Recipe[] = [];
    if (breakfast.length > 0) plan.push(breakfast[Math.floor(Math.random() * breakfast.length)]);
    if (lunch.length > 0) plan.push(lunch[Math.floor(Math.random() * lunch.length)]);
    if (dinner.length > 0) plan.push(dinner[Math.floor(Math.random() * dinner.length)]);
    if (snack.length > 0) plan.push(snack[Math.floor(Math.random() * snack.length)]);

    return plan;
};
