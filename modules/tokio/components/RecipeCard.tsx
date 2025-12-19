
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
    recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    return (
        <div className="bg-gray-800/50 border border-white/10 rounded-lg overflow-hidden">
            <img src={recipe.imageUrl} alt={recipe.name} className="w-full h-40 object-cover" />
            <div className="p-4">
                <h3 className="font-bold text-white">{recipe.name}</h3>
                <div className="flex justify-between text-xs text-gray-400 mt-2">
                    <span>{recipe.calories} kcal</span>
                    <span>{recipe.prepTime}</span>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
