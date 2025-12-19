import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useModules } from '../hooks/useModules';
import { useLanguage } from '../contexts/LanguageContext';
import type { CityModule } from '../types';

interface WorldMapProps {
    onPinClick: (module: CityModule) => void;
}

// Extracted Desktop Globe view to its own component to encapsulate its logic
const DesktopGlobeView: React.FC<{
    pointsData: any[];
    onPinClick: (module: CityModule) => void;
}> = ({ pointsData, onPinClick }) => {
    const globeContainerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const [Globe, setGlobe] = useState<React.ComponentType<any> | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [hoveredPoint, setHoveredPoint] = useState<any | null>(null);

    // Effect for dynamically loading the globe library and its dependencies
    useEffect(() => {
        // A more robust script loader that waits for a global variable to be available
        const loadScript = (src: string, id: string, globalVar: string): Promise<any> => {
            return new Promise((resolve, reject) => {
                // Check if the script is already loaded and the global exists
                // @ts-ignore
                if (document.getElementById(id) && window[globalVar]) {
                    // @ts-ignore
                    return resolve(window[globalVar]);
                }

                // If script tag exists from a previous failed attempt, remove it.
                const existingScript = document.getElementById(id);
                if (existingScript) {
                    existingScript.remove();
                }

                const script = document.createElement('script');
                script.id = id;
                script.src = src;
                script.async = true;

                script.onload = () => {
                    // Script has downloaded, now poll for the global variable to appear.
                    let retries = 0;
                    const maxRetries = 100; // Poll for up to 10 seconds
                    const interval = 100;

                    const intervalId = setInterval(() => {
                        // @ts-ignore
                        if (window[globalVar]) {
                            clearInterval(intervalId);
                            // @ts-ignore
                            resolve(window[globalVar]);
                        } else if (retries >= maxRetries) {
                            clearInterval(intervalId);
                            reject(new Error(`Timed out waiting for global variable '${globalVar}' after loading ${src}.`));
                        }
                        retries++;
                    }, interval);
                };

                script.onerror = () => {
                    reject(new Error(`Failed to load script: ${src}`));
                };

                document.head.appendChild(script);
            });
        };

        // Check if Globe is already available to prevent re-loading
        // @ts-ignore
        if (window.Globe) {
            // @ts-ignore
            setGlobe(() => window.Globe);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setLoadError(null);
        
        // Chain the loading: three.js first, then react-globe.gl
        loadScript("https://unpkg.com/three@0.158.0/build/three.min.js", "three-js-lib", "THREE")
            .then(() => loadScript("https://unpkg.com/react-globe.gl@2.27.2/dist/react-globe.gl.min.js", "react-globe-gl-lib", "Globe"))
            .then(GlobeComponent => {
                setGlobe(() => GlobeComponent);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Error loading globe scripts:", error);
                setLoadError(error.message || 'An unknown error occurred while loading the globe.');
                setIsLoading(false);
            });

    }, []);

    // Effect for measuring the container size
    useEffect(() => {
        const container = globeContainerRef.current;
        if (!container) return;

        const observer = new ResizeObserver(() => {
            setDimensions({
                width: container.offsetWidth,
                height: container.offsetHeight,
            });
        });
        observer.observe(container);
        
        setDimensions({
            width: container.offsetWidth,
            height: container.offsetHeight,
        });

        return () => {
            observer.disconnect();
        };
    }, []);
    
    // Effect for changing cursor on hover
    useEffect(() => {
        const globeEl = globeContainerRef.current;
        if (globeEl) {
            globeEl.style.cursor = hoveredPoint ? 'pointer' : 'grab';
        }
    }, [hoveredPoint]);


    return (
        <div ref={globeContainerRef} className="hidden md:block w-full h-full cursor-grab active:cursor-grabbing">
            {isLoading && (
                 <div className="flex items-center justify-center w-full h-full text-white/50">
                    Loading Globe...
                </div>
            )}
            {loadError && !isLoading && (
                 <div className="flex flex-col items-center justify-center w-full h-full text-amber-400/80 p-4 text-center">
                    <p className="font-semibold">Failed to load Globe.</p>
                    <p className="text-sm text-white/60 mt-2">{loadError}</p>
                    <p className="text-sm text-white/60 mt-1">Please try refreshing the page.</p>
                </div>
            )}
            {Globe && dimensions.width > 0 && !isLoading && !loadError && (
                <Globe
                    width={dimensions.width}
                    height={dimensions.height}
                    globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
                    atmosphereColor="#000000"
                    backgroundColor="rgba(0,0,0,0)"
                    pointsData={pointsData}
                    pointAltitude={0.03}
                    pointRadius={(p: any) => (p === hoveredPoint ? 0.7 : 0.4)}
                    pointColor={(p: any) => (p === hoveredPoint ? '#F59E0B' : p.color)}
                    onPointClick={(point: object) => onPinClick(point as CityModule)}
                    onPointHover={setHoveredPoint}
                    pointsTransitionDuration={1000}
                    labelsData={pointsData}
                    labelLat={(d: any) => d.lat}
                    labelLng={(d: any) => d.lng}
                    labelText={(d: any) => d.city}
                    labelSize={(p: any) => (p === hoveredPoint ? 0.6 : 0.45)}
                    labelDotRadius={(p: any) => (p === hoveredPoint ? 0.7 : 0.4)}
                    labelColor={() => 'rgba(255, 255, 255, 1)'}
                    labelResolution={2}
                    labelsTransitionDuration={1000}
                />
            )}
        </div>
    );
};


const WorldMap: React.FC<WorldMapProps> = ({ onPinClick }) => {
    const { modules } = useModules();
    const { t } = useLanguage();

    const pointsData = useMemo(() => modules.map(module => ({
        ...module,
        lat: module.coords.lat,
        lng: module.coords.lng,
        color: '#FBBF24' // Tailwind amber-400 for gold pins
    })), [modules]);

    // Responsive Fallback: List View for mobile
    const MobileListView = () => (
        <div className="md:hidden p-4 sm:p-6 overflow-y-auto h-full bg-stone-100 dark:bg-gray-800">
             <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">{t('worldmap.mobileTitle')}</h2>
            <div className="space-y-4">
                {modules.map((module, index) => (
                    <div 
                        key={module.id} 
                        className="bg-white dark:bg-gray-700 rounded-lg shadow p-4 flex items-center justify-between transition-shadow hover:shadow-lg"
                    >
                        <div className="flex items-center">
                           <span className="text-2xl font-bold text-amber-300 mr-4">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{module.city}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{module.theme}</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => onPinClick(module)}
                            className="bg-amber-500 text-white text-sm font-bold py-2 px-3 rounded-md hover:bg-amber-600 transition-colors flex-shrink-0"
                        >
                            {t('worldmap.mobileButton')}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-full h-[calc(100vh-80px)] relative bg-black">
            <DesktopGlobeView pointsData={pointsData} onPinClick={onPinClick} />
            <MobileListView />
        </div>
    );
};

export default WorldMap;