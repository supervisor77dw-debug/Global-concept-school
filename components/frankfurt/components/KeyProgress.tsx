
import React from 'react';
import { GoldKeyIcon } from '../Icons';

interface KeyProgressProps {
    submodulesDone: number;
    totalSubmodules: number;
}

// Simplified paths for the Frankfurt skyline buildings
const skylinePaths = [
    "M20,100 L20,80 L40,80 L40,100 Z", // Building 1
    "M50,100 L50,70 L70,70 L70,100 Z", // Building 2
    "M80,100 L80,50 L100,50 L100,100 Z", // Building 3 (Messeturm)
    "M110,100 L110,75 L130,75 L130,100 Z", // Building 4
    "M140,100 L140,60 L160,60 L160,100 Z", // Building 5 (Commerzbank)
    "M170,100 L170,85 L190,85 L190,100 Z", // Building 6
    "M200,100 L200,65 L220,65 L220,100 Z", // Building 7 (Main Tower)
    "M230,100 L230,80 L250,80 L250,100 Z", // Building 8
    "M260,100 L260,70 L280,70 L280,100 Z", // Building 9
    "M290,100 L290,55 L310,55 L310,100 Z", // Building 10 (Omniturm)
    "M320,100 L320,75 L340,75 L340,100 Z", // Building 11
];


const KeyProgress: React.FC<KeyProgressProps> = ({ submodulesDone, totalSubmodules }) => {
    const hasGoldKey = submodulesDone >= totalSubmodules;

    return (
        <div className="relative w-full max-w-2xl mx-auto aspect-[3/1]">
            <svg viewBox="0 0 360 120" className="w-full h-full">
                <defs>
                    <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                </defs>
                
                {/* Skyline Base */}
                <rect x="0" y="100" width="360" height="20" fill="#1F2937" />

                {/* Skyline Buildings */}
                {skylinePaths.map((path, index) => (
                    <path
                        key={index}
                        d={path}
                        className={`transition-all duration-700 ease-in-out`}
                        fill={index < submodulesDone ? 'url(#gold-gradient)' : '#374151'}
                        stroke="#111827"
                        strokeWidth="0.5"
                    />
                ))}

                {/* Gold Key */}
                {hasGoldKey && (
                     <g transform="translate(160, 10) scale(0.3)" className="animate-fade-in">
                        <GoldKeyIcon />
                     </g>
                )}
            </svg>
        </div>
    );
};

export default KeyProgress;
