import type { Badge } from '../../../types';
import { CameraIcon, SparklesIcon, VideoCameraIcon, HomeIcon } from '../Icons';

const badges: Badge[] = [
    { id: 'selfie_queen', title: 'Selfie Queen', icon: CameraIcon },
    { id: 'pmu_master', title: 'PMU Master', icon: SparklesIcon },
    { id: 'reel_creator', title: 'Reel Creator', icon: VideoCameraIcon },
    { id: 'studio_stylist', title: 'Studio Stylist', icon: HomeIcon }
];

export const getBadges = (): Badge[] => badges;
