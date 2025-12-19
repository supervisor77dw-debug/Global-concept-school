import React, { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { CityModule, StoryScript, VisionMovie } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import LosAngelesOnboarding from './LosAngelesOnboarding';
import { HomeIcon, StoryLabIcon, VisionMovieIcon, ShowcaseIcon, RedCarpetIcon, ProfileIcon, ArrowLeftIcon, LosAngelesLogoIcon } from './Icons';

// --- Main Module View ---

interface LosAngelesModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type LATab = 'home' | 'storyLab' | 'visionMovie' | 'showcase' | 'redCarpet' | 'profile';

const LosAngelesModuleView: React.FC<LosAngelesModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<LATab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).losAngelesProgress;

  if (!progress?.onboardingComplete) {
    return <LosAngelesOnboarding module={module} />;
  }

  const tabs: { id: LATab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('la.tab.home') },
    { id: 'storyLab', icon: StoryLabIcon, label: t('la.tab.storyLab') },
    { id: 'visionMovie', icon: VisionMovieIcon, label: t('la.tab.visionMovie') },
    { id: 'showcase', icon: ShowcaseIcon, label: t('la.tab.showcase') },
    { id: 'redCarpet', icon: RedCarpetIcon, label: t('la.tab.redCarpet') },
    { id: 'profile', icon: ProfileIcon, label: t('la.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'storyLab': return <StoryLabTab />;
      case 'visionMovie': return <VisionToMovieTab />;
      case 'showcase': return <ShowcaseTab />;
      case 'redCarpet': return <RedCarpetTab />;
      default: return <div><h2 className="text-2xl font-bold text-gray-800 dark:text-white">{t('la.tab.home')}</h2><p className="text-gray-500 dark:text-gray-400">Coming soon.</p></div>;
    }
  };

  return (
    <div className="bg-stone-50 dark:bg-black min-h-screen text-gray-800 dark:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-white dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-amber-500/5 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg shadow-lg">
                <LosAngelesLogoIcon className="h-8 w-8 text-black" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-white/10 px-2 py-0.5 rounded-full">19/19 - ICON TIER MODULE</span>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{t('la.header.title')}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6">
            {renderContent()}
          </div>
          <nav className="border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/30 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-amber-500 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-amber-500 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

// --- Tab Components ---

const StoryLabTab: React.FC = () => {
  const { t } = useLanguage();
  const { getProgress, updateModuleProgress } = useProgress();
  const [prompt, setPrompt] = useState('');
  const [scriptType, setScriptType] = useState<'Blockbuster' | 'Indie Drama' | 'Motivational Speech'>('Blockbuster');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedScript, setGeneratedScript] = useState<Omit<StoryScript, 'id'|'createdAt'|'prompt'|'type'> | null>(null);
  
  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError(null);
    setGeneratedScript(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a Hollywood scriptwriter. Based on the following idea: "${prompt}", create one short script for a "${scriptType}". Provide a title, logline, a short scene description, camera directions, and a soundtrack suggestion.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              logline: { type: Type.STRING },
              scene: { type: Type.STRING },
              camera: { type: Type.STRING },
              soundtrack: { type: Type.STRING },
            }
          }
        }
      });
      
      const result = JSON.parse(response.text);
      setGeneratedScript(result);
    } catch (err) {
      console.error(err);
      setError(t('la.storyLab.error'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (!generatedScript) return;
    const progress = getProgress('los-angeles');
    if (!progress.losAngelesProgress) return;

    const newScript: StoryScript = {
        ...generatedScript,
        id: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        prompt,
        type: scriptType,
    };

    updateModuleProgress('los-angeles', {
        losAngelesProgress: {
            ...progress.losAngelesProgress,
            scripts: [...progress.losAngelesProgress.scripts, newScript]
        }
    });
    alert('Script saved to Showcase!');
    setGeneratedScript(null);
  };

  return (
    <div className="animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('la.storyLab.title')}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{t('la.storyLab.subtitle')}</p>
        <div className="space-y-4">
            <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder={t('la.storyLab.prompt')}
                rows={4}
                className="w-full p-3 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-amber-500 focus:border-amber-500"
            />
             <div>
                <div className="flex space-x-2">
                    {(['Blockbuster', 'Indie Drama', 'Motivational Speech'] as const).map(s => (
                        <button key={s} onClick={() => setScriptType(s)} className={`px-4 py-2 text-sm font-semibold rounded-full ${scriptType === s ? 'bg-amber-500 text-black' : 'bg-gray-200 dark:bg-white/10'}`}>
                            {s}
                        </button>
                    ))}
                </div>
            </div>
            <button onClick={handleGenerate} disabled={isLoading || !prompt} className="w-full bg-amber-500 text-black font-bold py-3 px-4 rounded-lg hover:bg-amber-400 disabled:opacity-50">
                {isLoading ? t('la.storyLab.generating') : t('la.storyLab.cta')}
            </button>
            {error && <p className="text-red-500 text-center">{error}</p>}
        </div>

        {generatedScript && (
            <div className="mt-8">
                <div className="mt-6 p-4 bg-gray-100 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">{generatedScript.title}</h3>
                    <p className="text-amber-600 dark:text-amber-400 text-sm font-semibold mt-1 italic">"{generatedScript.logline}"</p>
                    <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-300">
                        <p><strong className="text-gray-700 dark:text-white">Scene:</strong> {generatedScript.scene}</p>
                        <p><strong className="text-gray-700 dark:text-white">Camera:</strong> {generatedScript.camera}</p>
                        <p><strong className="text-gray-700 dark:text-white">Soundtrack:</strong> {generatedScript.soundtrack}</p>
                    </div>
                    <button onClick={handleSave} className="mt-4 bg-white/80 dark:bg-black/20 border border-gray-300 dark:border-white/20 text-xs font-bold py-1 px-3 rounded-full hover:bg-white dark:hover:bg-black/40">{t('la.storyLab.save')}</button>
                </div>
            </div>
        )}
    </div>
  );
};

const VisionToMovieTab: React.FC = () => {
    const { t } = useLanguage();
    const { getProgress, updateModuleProgress } = useProgress();
    const [vision, setVision] = useState('');
    const [style, setStyle] = useState<'Hollywood Glamour' | 'Business CEO' | 'Luxury Lifestyle'>('Hollywood Glamour');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedScript, setGeneratedScript] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!vision) return;
        setIsLoading(true);
        setError(null);
        setGeneratedScript(null);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: `You are a movie trailer producer. Create a script for a 30-second movie trailer based on this vision: "${vision}". The style should be "${style}". Describe the opening shot, key scenes with voiceover, and a concluding shot with the brand name. Be concise and powerful.`,
            });
            setGeneratedScript(response.text);

            const progress = getProgress('los-angeles');
            if (!progress.losAngelesProgress) return;
            const newMovie: VisionMovie = {
                id: new Date().toISOString(),
                visionText: vision,
                style,
                script: response.text,
                createdAt: new Date().toISOString(),
            };
             updateModuleProgress('los-angeles', {
                losAngelesProgress: {
                    ...progress.losAngelesProgress,
                    visionMovies: [...progress.losAngelesProgress.visionMovies, newMovie]
                }
            });

        } catch (err) {
            console.error(err);
            setError(t('la.visionMovie.error'));
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('la.visionMovie.title')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">{t('la.visionMovie.subtitle')}</p>
            <div className="space-y-4">
                <textarea
                    value={vision}
                    onChange={e => setVision(e.target.value)}
                    placeholder={t('la.visionMovie.prompt')}
                    rows={5}
                    className="w-full p-3 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-amber-500 focus:border-amber-500"
                />
                <div>
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t('la.visionMovie.style')}</label>
                    <div className="flex space-x-2 mt-2">
                        {(['Hollywood Glamour', 'Business CEO', 'Luxury Lifestyle'] as const).map(s => (
                            <button key={s} onClick={() => setStyle(s)} className={`px-4 py-2 text-sm font-semibold rounded-full ${style === s ? 'bg-amber-500 text-black' : 'bg-gray-200 dark:bg-white/10'}`}>
                                {t(`la.visionMovie.style.${s === 'Hollywood Glamour' ? 'glamour' : s === 'Business CEO' ? 'ceo' : 'luxury'}`)}
                            </button>
                        ))}
                    </div>
                </div>
                <button onClick={handleGenerate} disabled={isLoading || !vision} className="w-full bg-amber-500 text-black font-bold py-3 px-4 rounded-lg hover:bg-amber-400 disabled:opacity-50">
                    {isLoading ? t('la.visionMovie.generating') : t('la.visionMovie.cta')}
                </button>
                {error && <p className="text-red-500 text-center">{error}</p>}
            </div>

            {generatedScript && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{t('la.visionMovie.resultTitle')}</h3>
                    <div className="relative p-6 bg-gray-800 text-white rounded-lg border-2 border-amber-400/50 shadow-lg font-mono text-sm whitespace-pre-wrap">
                        <img src={`https://picsum.photos/seed/${vision.slice(0,10)}/800/450`} alt="Vision Trailer" className="absolute inset-0 w-full h-full object-cover opacity-10 rounded-md" />
                        <div className="relative z-10">{generatedScript}</div>
                    </div>
                </div>
            )}
        </div>
    );
};

const ShowcaseTab: React.FC = () => {
    const { t } = useLanguage();
    const { getProgress } = useProgress();
    const progress = getProgress('los-angeles').losAngelesProgress;

    const scripts = progress?.scripts || [];
    const movies = progress?.visionMovies || [];

    if (scripts.length === 0 && movies.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('la.showcase.title')}</h2>
                <p className="text-gray-500 dark:text-gray-400">{t('la.showcase.empty')}</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('la.showcase.title')}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">{t('la.showcase.subtitle')}</p>
            
            {scripts.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-4">{t('la.showcase.scripts')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {scripts.slice().reverse().map(script => (
                            <div key={script.id} className="p-4 bg-gray-100 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                                <span className="px-2 py-0.5 text-xs font-bold bg-amber-200 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 rounded-full">{script.type}</span>
                                <h4 className="font-bold mt-2 text-gray-800 dark:text-white">{script.title}</h4>
                                <p className="text-sm italic text-gray-500 dark:text-gray-400">"{script.logline}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

             {movies.length > 0 && (
                <div>
                    <h3 className="text-xl font-semibold mb-4">{t('la.showcase.movies')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {movies.slice().reverse().map(movie => (
                           <div key={movie.id} className="bg-gray-800 text-white rounded-lg overflow-hidden border border-amber-400/20">
                               <img src={`https://picsum.photos/seed/${movie.visionText.slice(0,10)}/800/450`} alt="Vision movie" className="w-full h-32 object-cover" />
                               <div className="p-4">
                                   <p className="text-sm italic">"{movie.visionText}"</p>
                                   <span className="mt-2 inline-block px-2 py-0.5 text-xs font-bold bg-gray-700 text-gray-300 rounded-full">{movie.style}</span>
                               </div>
                           </div>
                       ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const RedCarpetTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in text-center flex flex-col items-center justify-center h-full">
            <div className="w-24 h-24 bg-red-600/10 dark:bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                <RedCarpetIcon className="w-16 h-16 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('la.redCarpet.title')}</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-8">{t('la.redCarpet.subtitle')}</p>
            <button className="bg-red-600 text-white font-bold py-3 px-8 rounded-full hover:bg-red-700 transition-transform hover:scale-105">
                {t('la.redCarpet.cta')}
            </button>
        </div>
    );
};

export default LosAngelesModuleView;