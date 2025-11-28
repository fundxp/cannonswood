import { Fixture } from '../types';

export const FIXTURES: Fixture[] = [
    {
        id: 3,
        homeTeam: 'Cannons Wood',
        awayTeam: 'Newbury Forest',
        date: '28 Nov',
        time: '19:45',
        logoHome: '/cannons-wood-logo.png',
        logoAway: 'https://picsum.photos/seed/newbury/80/80',
        status: 'Upcoming'
    },
    {
        id: 1,
        homeTeam: 'Cannons Wood',
        awayTeam: 'Southend Manor',
        homeScore: 2,
        awayScore: 2,
        date: '22 Nov',
        logoHome: '/cannons-wood-logo.png',
        logoAway: '/southend-manor-logo.jpg',
        status: 'Finished',
        result: 'Draw'
    },
    {
        id: 2,
        homeTeam: 'Cannons Wood',
        awayTeam: 'Clapton Community',
        homeScore: 4,
        awayScore: 1,
        date: '14 Nov',
        logoHome: '/cannons-wood-logo.png',
        logoAway: 'https://picsum.photos/seed/clapton/80/80',
        status: 'Finished',
        result: 'Victory'
    }
];
