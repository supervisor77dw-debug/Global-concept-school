import type { Badge } from '../../../types';
import { StoryLabIcon, VisionMovieIcon, RedCarpetIcon, ProfileIcon } from '../Icons';

const badges: Badge[] = [
    { id: 'script_writer', title: 'Script Writer', icon: StoryLabIcon },
    { id: 'visionary_filmmaker', title: 'Visionary Filmmaker', icon: VisionMovieIcon },
    { id: 'red_carpet_ready', title: 'Red Carpet Ready', icon: RedCarpetIcon },
    { id: 'rising_star', title: 'Rising Star', icon: ProfileIcon }
];

export const getBadges = (): Badge[] => badges;
