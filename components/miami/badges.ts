import type { Badge } from '../../types';
import { PlannerIcon, CreateIcon, CommunityIcon, ProfileIcon } from './Icons';

const badges: Badge[] = [
    { id: 'week_planner', title: 'Week 1 Planned', icon: PlannerIcon },
    { id: 'first_post', title: 'First Post Created', icon: CreateIcon },
    { id: 'community_leader', title: 'Community Leader', icon: CommunityIcon },
    { id: 'miami_graduate', title: 'Miami Graduate', icon: ProfileIcon }
];

export const getBadges = (): Badge[] => badges;
