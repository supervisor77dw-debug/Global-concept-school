
import type { Badge } from '../../types';
import { ConnectorIcon, LabIcon, AwardsIcon } from './Icons';

const badges: Badge[] = [
    { id: 'top_connector', title: 'Top Connector', icon: ConnectorIcon },
    { id: 'master_pitcher', title: 'Master Pitcher', icon: LabIcon },
    { id: 'freedom_icon', title: 'Freedom Icon', icon: AwardsIcon }
];

export const getBadges = (): Badge[] => badges;
