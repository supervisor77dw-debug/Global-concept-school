
import React from 'react';

interface DiamondProps {
    className?: string;
    isFilled?: boolean;
}

export const Diamond: React.FC<DiamondProps> = ({ className, isFilled }) => {
    return (
        <div className={`relative w-16 h-16 ${className}`}>
            <div
                className={`absolute w-full h-full transform rotate-45 ${isFilled ? 'bg-amber-400' : 'border-2 border-amber-400'}`}
            ></div>
        </div>
    );
};
