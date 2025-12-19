import React, { useState } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { MusicNoteIcon } from '../Icons';

interface MusicPickerProps {
    tags: string[];
}

const MusicPicker: React.FC<MusicPickerProps> = ({ tags }) => {
    const { t } = useLanguage();
    const [selectedGenre, setSelectedGenre] = useState(tags[0] || 'sunset_beats');

    const genreMap: Record<string, string> = {
        'sunset_beats': t('ibiza.music.genre.sunset_beats'),
        'luxury_lounge': t('ibiza.music.genre.luxury_lounge'),
        'elegance_piano': t('ibiza.music.genre.elegance_piano'),
        'rnb_glow': t('ibiza.music.genre.rnb_glow'),
    };

    return (
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
            <h4 className="text-sm font-bold text-gray-300 mb-3 flex items-center">
                <MusicNoteIcon className="w-5 h-5 mr-2 text-cyan-400" />
                {t('ibiza.music.title')}
            </h4>
            <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                    <button 
                        key={tag}
                        onClick={() => setSelectedGenre(tag)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${selectedGenre === tag ? 'bg-cyan-500 text-black' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                    >
                        {genreMap[tag] || tag}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MusicPicker;
