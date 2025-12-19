
import React from 'react';
import { PassportStampIcon } from '../Icons';

interface PassportProps {
    lessonsCompleted: number;
    totalLessons: number;
}

const Passport: React.FC<PassportProps> = ({ lessonsCompleted, totalLessons }) => {
    const stamps = Array.from({ length: 7 }, (_, i) => i); // Represent 7 chapters

    return (
        <div className="bg-gray-800/50 border border-blue-400/10 rounded-lg p-6 max-w-xl mx-auto">
            <div className="grid grid-cols-4 gap-4">
                {stamps.map(stampIndex => {
                    const lessonsPerStamp = Math.ceil(totalLessons / stamps.length);
                    const isStamped = lessonsCompleted >= (stampIndex + 1) * lessonsPerStamp;
                    return (
                        <div 
                            key={stampIndex}
                            className={`aspect-square flex flex-col items-center justify-center p-2 rounded-lg border-2 border-dashed transition-all duration-500
                                ${isStamped ? 'border-blue-400/80 bg-blue-500/10' : 'border-gray-700'}`
                            }
                        >
                            <PassportStampIcon 
                                className={`w-10 h-10 transition-all duration-500 ${isStamped ? 'text-blue-400 opacity-100 scale-100' : 'text-gray-600 opacity-50 scale-90'}`}
                            />
                            <span className={`text-xs font-bold mt-1 ${isStamped ? 'text-blue-300' : 'text-gray-500'}`}>
                                CH. {stampIndex + 1}
                            </span>
                        </div>
                    );
                })}
                 <div className="aspect-square flex flex-col items-center justify-center p-2 rounded-lg bg-gray-900/50 text-center">
                    <p className="text-2xl font-bold text-white">{lessonsCompleted}/{totalLessons}</p>
                    <p className="text-xs text-gray-400">Lektionen</p>
                 </div>
            </div>
        </div>
    );
};

export default Passport;
