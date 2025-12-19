
import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { CalendarDaysIcon, MapPinIcon, CheckCircleIcon } from './Icons';
import EventDetailsModal from './EventDetailsModal';

// Mock data for events
export interface Event {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
}

const mockEvents: Event[] = [
    {
        id: 1,
        title: "Founder's Roundtable: Scaling Your Beauty Empire",
        date: "2024-10-15",
        time: "6:00 PM - 8:00 PM EST",
        location: "Virtual Event (Zoom)",
        description: "An intimate virtual session with top beauty founders discussing growth strategies, funding, and brand building in the digital age. Bring your toughest questions for a live Q&A session with industry titans who have successfully navigated the path you're on."
    },
    {
        id: 2,
        title: "Prestige Connect: NYC Rooftop Mixer",
        date: "2024-10-28",
        time: "7:00 PM - 10:00 PM EST",
        location: "The Glass House, Manhattan",
        description: "An exclusive, in-person networking event for Freedom Tier members. Enjoy cocktails and conversations with panoramic views of the city. This is your opportunity to forge powerful alliances in a stunning, informal setting."
    },
    {
        id: 3,
        title: "VC Pitch Practice & Feedback",
        date: "2024-11-05",
        time: "4:00 PM - 6:00 PM EST",
        location: "Virtual Event (Google Meet)",
        description: "A closed-door session where you can practice your pitch in front of a panel of angel investors and VCs and receive direct, unfiltered feedback. Limited spots available to ensure quality interaction."
    }
];

const NewYorkEventsTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();
    const [rsvpdEvents, setRsvpdEvents] = useState<number[]>([]);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [rsvpConfirmation, setRsvpConfirmation] = useState<string | null>(null);

    const handleRsvp = (event: Event) => {
        const isCurrentlyRsvpd = rsvpdEvents.includes(event.id);
        
        if (!isCurrentlyRsvpd) {
            setRsvpdEvents(prev => [...prev, event.id]);
            setSelectedEvent(null); // Close details modal
            setRsvpConfirmation(event.title); // Show confirmation
        } else {
            // Un-RSVP: Just update state without confirmation
            setRsvpdEvents(prev => prev.filter(id => id !== event.id));
        }
    };

    const handleCloseModal = () => {
        setSelectedEvent(null);
    };

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">{t('ny.events.title')}</h2>
            <p className="text-gray-400 mb-8">{t('ny.events.subtitle')}</p>

            <div className="space-y-6">
                {mockEvents.map(event => {
                    const isRsvpd = rsvpdEvents.includes(event.id);
                    return (
                        <div key={event.id} className="group bg-gray-800/50 border border-amber-400/10 rounded-lg p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-amber-400/30 hover:shadow-lg hover:shadow-amber-500/5">
                            <div>
                                <h3 className="text-xl font-bold text-amber-400 flex items-center gap-3">
                                    <span>{event.title}</span>
                                    {isRsvpd && (
                                        <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                                            {t('ny.events.rsvpd')}
                                        </span>
                                    )}
                                </h3>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-300 mt-2">
                                    <div className="flex items-center">
                                        <CalendarDaysIcon className="w-4 h-4 mr-2 text-gray-400" />
                                        <span>{new Date(event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <MapPinIcon className="w-4 h-4 mr-2 text-gray-400" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                                <p className="text-gray-400 mt-3 max-w-2xl line-clamp-2">{event.description}</p>
                            </div>
                            <div className="flex-shrink-0">
                                <button
                                    onClick={() => setSelectedEvent(event)}
                                    className={`w-full md:w-36 text-center font-bold py-2 px-4 rounded-lg transition-colors duration-300 bg-gray-700 text-white hover:bg-gray-600 group-hover:bg-amber-500 group-hover:text-black`}
                                >
                                    {t('ny.events.detailsButton')}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
            {selectedEvent && (
                <EventDetailsModal
                    event={selectedEvent}
                    isRsvpd={rsvpdEvents.includes(selectedEvent.id)}
                    onRsvp={handleRsvp}
                    onClose={handleCloseModal}
                />
            )}
            {rsvpConfirmation && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in-fast">
                    <div className="bg-gray-900 border border-green-500/30 rounded-xl shadow-2xl w-full max-w-md text-center p-8 transform transition-all">
                        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white">{t('ny.events.rsvp.confirmedTitle')}</h3>
                        <p className="text-gray-400 mt-2">{t('ny.events.rsvp.confirmedBody', { eventTitle: rsvpConfirmation })}</p>
                        <button
                            onClick={() => setRsvpConfirmation(null)}
                            className="mt-6 bg-amber-500 text-black font-bold py-2 px-6 rounded-lg hover:bg-amber-400"
                        >
                            {t('ny.events.rsvp.confirmedCta')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NewYorkEventsTab;
