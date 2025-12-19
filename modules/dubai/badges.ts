
import type { Badge } from '../../types';
import { GrowthIcon, PeopleIcon } from './Icons';

const badges: Badge[] = [
    { id: 'growth_key', title: 'Growth Key', icon: GrowthIcon },
    { id: 'team_builder', title: 'Team Builder', icon: PeopleIcon }
];

export const getBadges = (): Badge[] => badges;
