import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { CameraIcon, SparklesIcon } from './Icons';

// Mock function to simulate file to base64 conversion
const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
});


const MailandCameraTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const [image, setImage] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImage(file);
            setImageUrl(URL.createObjectURL(file));
            setError(null);
        }
    };

    const handleSubmit = async () => {
        if (!image) return;

        setIsLoading(true);
        setError(null);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            
            const base64Data = await toBase64(image);
            
            const imagePart = {
                inlineData: {
                    mimeType: image.type,
                    data: base64Data,
                },
            };

            const textPart = {
                text: "Analyze this outfit for a high-end, elegant context. Provide one sentence of constructive feedback and a style score from 0 to 100. Format your response as a JSON object with two keys: 'feedback' (string) and 'score' (number)."
            };

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: { parts: [imagePart, textPart] },
                config: {
                    responseMimeType: "application/json",
                }
            });

            const resultText = response.text.trim();
            const resultJson = JSON.parse(resultText);

            const { feedback, score } = resultJson;

            const progress = getProgress(module.id);
            const mailandProgress = progress.mailandProgress;
            if (mailandProgress && imageUrl) {
                const newLook = {
                    id: new Date().toISOString(),
                    imageUrl: imageUrl, 
                    feedback,
                    score,
                    isNew: true,
                };
                updateModuleProgress(module.id, {
                    mailandProgress: {
                        ...mailandProgress,
                        looks: [...mailandProgress.looks, newLook]
                    }
                });
            }

            // Reset state
            setImage(null);
            setImageUrl(null);

        } catch (err) {
            console.error("Gemini API error:", err);
            setError("Failed to get feedback. Please try another image.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-fade-in text-center">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Style Analyzer</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Upload a photo of your outfit to get AI-powered feedback.</p>

            <div className="max-w-md mx-auto">
                <div className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 h-64 flex items-center justify-center">
                    {imageUrl ? (
                        <img src={imageUrl} alt="Outfit preview" className="max-h-full max-w-full rounded-md" />
                    ) : (
                        <div className="text-center text-gray-400 dark:text-gray-500">
                            <CameraIcon className="w-12 h-12 mx-auto" />
                            <p className="mt-2 text-sm">Preview will appear here</p>
                        </div>
                    )}
                </div>
                
                {error && <p className="text-red-500 mt-2">{error}</p>}

                <div className="mt-4 flex items-center justify-center space-x-4">
                    <label htmlFor="file-upload" className="cursor-pointer bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold py-2 px-4 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600">
                        Choose Image
                    </label>
                    <input id="file-upload" type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                    
                    <button 
                        onClick={handleSubmit} 
                        disabled={!image || isLoading}
                        className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-black dark:hover:bg-white disabled:bg-gray-400 dark:disabled:bg-gray-600 flex items-center justify-center"
                    >
                        {isLoading ? (
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : <SparklesIcon className="w-5 h-5 mr-2" />}
                        {isLoading ? 'Analyzing...' : 'Get Feedback'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MailandCameraTab;
