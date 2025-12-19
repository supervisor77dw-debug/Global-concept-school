
import type { Badge } from '../../types';
import { RiteIcon, LabIcon, GalaIcon, ProfileIcon } from './Icons';

const badges: Badge[] = [
    { id: 'the_rite_initiate', title: 'The Rite Initiate', icon: RiteIcon },
    { id: 'alchemist', title: 'Alchemist', icon: LabIcon },
    { id: 'gala_attendee', title: 'Gala Attendee', icon: GalaIcon },
    { id: 'diamond_cutter_graduate', title: 'Diamond Cutter Graduate', icon: ProfileIcon }
];

export const getBadges = (): Badge[] => badges;
