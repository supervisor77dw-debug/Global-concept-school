
import React from 'react';
import type { Event } from './NewYorkEventsTab';
import { useLanguage } from '../../contexts/LanguageContext';
import { XMarkIcon, CalendarDaysIcon, MapPinIcon } from './Icons';

interface EventDetailsModalProps {
    event: Event;
    isRsvpd: boolean;
    onRsvp: (event: Event) => void;
    onClose: () => void;
}

const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ event, isRsvpd, onRsvp, onClose }) => {
    const { t } = useLanguage();

    return (
        <div 
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in-fast"
            onClick={onClose}
        >
            <div 
                className="bg-gray-900 border border-amber-400/20 rounded-xl shadow-2xl w-full max-w-2xl transform transition-all"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-700/50 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">{t('ny.events.modal.title')}</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:bg-gray-700">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6">
                    <h3 className="text-2xl font-bold text-amber-400 mb-4">{event.title}</h3>
                    
                    <div className="space-y-3 text-gray-300 mb-6">
                        <div className="flex items-center">
                            <CalendarDaysIcon className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                            <span>{new Date(event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })} @ {event.time}</span>
                        </div>
                        <div className="flex items-center">
                            <MapPinIcon className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                            <span>{t('ny.events.location')}: {event.location}</span>
                        </div>
                    </div>

                    <p className="text-gray-400 whitespace-pre-wrap">{event.description}</p>
                </div>
                <div className="p-6 bg-gray-800/50 rounded-b-xl">
                     <button
                        onClick={() => onRsvp(event)}
                        className={`w-full text-center font-bold py-3 px-4 rounded-lg transition-colors ${isRsvpd ? 'bg-gray-600 text-gray-300' : 'bg-amber-500 text-black hover:bg-amber-400'}`}
                    >
                        {isRsvpd ? t('ny.events.rsvpd') : t('ny.events.rsvp')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventDetailsModal;
