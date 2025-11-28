export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  image: string;
  category: string;
}

export interface Fixture {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  date: string;
  time?: string;
  logoHome: string;
  logoAway: string;
  status: 'Upcoming' | 'Live' | 'Finished';
  result?: 'Victory' | 'Draw' | 'Defeat';
}

export interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  message: string;
  timestamp: string;
  isMod?: boolean;
}

export interface LeagueRow {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number;
  points: number;
}

export interface SocialPost {
  id: string;
  platform: 'twitter' | 'instagram';
  username: string;
  handle: string;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  url: string;
}