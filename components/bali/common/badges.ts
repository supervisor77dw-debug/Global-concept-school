import type { Badge } from '../../../types';
import { CameraIcon, PencilSquareIcon, PhotoIcon, PlayIcon } from '../Icons';

const badges: Badge[] = [
    { id: 'first_selfie', title: 'First Video Selfie', icon: CameraIcon },
    { id: 'vision_board_created', title: 'Vision Board Created', icon: PhotoIcon },
    { id: '7_day_journaling', title: '7-Day Journaling', icon: PencilSquareIcon },
    { id: 'first_impulse', title: 'First Impulse', icon: PlayIcon }
];

export const getBadges = (): Badge[] => badges;
