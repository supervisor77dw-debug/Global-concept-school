
import React, { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { CityModule, GeneratedContact, NewYorkProgress } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { HandshakeIcon } from './Icons';
import { checkNewYorkProgression } from './gamification';

const NewYorkConnectorMapTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();
    const { getProgress, updateModuleProgress } = useProgress();
    const progress = getProgress(module.id).newYorkProgress;

    const [industry, setIndustry] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedContact, setGeneratedContact] = useState<GeneratedContact | null>(null);

    const handleGenerate = async () => {
        if (!industry) return;
        setIsLoading(true);
        setError(null);
        setGeneratedContact(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: `Generate a single fictional professional contact for a female beauty entrepreneur. The contact should be in the "${industry}" industry. Provide their name, company, role, and a brief, compelling reason why they are a valuable connection.`,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            company: { type: Type.STRING },
                            role: { type: Type.STRING },
                            reason: { type: Type.STRING },
                        }
                    }
                }
            });

            const result = JSON.parse(response.text);
            setGeneratedContact(result);
        } catch (err) {
            console.error(err);
            setError(t('ny.connector.error'));
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveContact = () => {
        if (!generatedContact || !progress) return;

        const alreadyExists = progress.connectionsMade.some(c => c.name === generatedContact.name && c.company === generatedContact.company);
        if (alreadyExists) {
            alert("Contact already saved!");
            return;
        }

        const nextProgress: NewYorkProgress = {
            ...progress,
            connectionsMade: [...progress.connectionsMade, generatedContact],
        };
        
        const updates = checkNewYorkProgression(nextProgress);

        updateModuleProgress(module.id, {
            newYorkProgress: {
                ...nextProgress,
                ...updates,
            }
        });
        setGeneratedContact(null);
        setIndustry('');
    };

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">{t('ny.connector.title')}</h2>
            <p className="text-gray-400 mb-6">{t('ny.connector.subtitle')}</p>

            <div className="bg-gray-800/50 border border-amber-400/10 rounded-lg p-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        value={industry}
                        onChange={e => setIndustry(e.target.value)}
                        placeholder={t('ny.connector.prompt')}
                        className="flex-grow bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-amber-500 focus:border-amber-500"
                    />
                    <button onClick={handleGenerate} disabled={isLoading || !industry} className="bg-amber-500 text-black font-bold py-3 px-6 rounded-lg hover:bg-amber-400 disabled:opacity-50">
                        {isLoading ? t('ny.connector.generating') : t('ny.connector.cta')}
                    </button>
                </div>
                {error && <p className="text-red-500 text-center mt-4">{error}</p>}
            </div>

            {generatedContact && (
                <div className="mt-8 bg-gray-800/50 p-6 rounded-lg animate-fade-in border-2 border-amber-400/30">
                    <h3 className="text-xl font-bold text-amber-400">{generatedContact.name}</h3>
                    <p className="font-semibold text-gray-300">{generatedContact.role} at {generatedContact.company}</p>
                    <p className="text-gray-400 mt-3">{generatedContact.reason}</p>
                    <button onClick={handleSaveContact} className="mt-4 bg-white text-black font-bold py-2 px-4 rounded-lg flex items-center space-x-2 hover:bg-gray-200">
                        <HandshakeIcon className="w-5 h-5" />
                        <span>{t('ny.connector.save')}</span>
                    </button>
                </div>
            )}
            
            <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">{progress?.connectionsMade.length || 0} Saved Connections</h3>
                 <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                    {progress?.connectionsMade.slice().reverse().map((contact, index) => (
                        <div key={index} className="bg-gray-800/50 p-3 rounded-lg">
                            <p className="font-semibold text-white">{contact.name}</p>
                            <p className="text-sm text-gray-400">{contact.role}, {contact.company}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewYorkConnectorMapTab;
