import React from 'react';
import { Calendar, ChevronRight, BarChart3, ArrowRight, Shield } from 'lucide-react';
import { Fixture, LeagueRow } from '../types';
import RSSFeedWidget from './RSSFeedWidget';
import { FIXTURES } from '../data/fixtures';
import { LEAGUE_TABLE_BOTTOM_5 } from '../data/leagueTable';

// --- COMPONENTS ---

export const NewsSection: React.FC = () => (
  <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-white tracking-tight drop-shadow-lg">Latest News</h2>
    </div>
    <RSSFeedWidget />
  </div>
);

export const FixturesSection: React.FC = () => (
  <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-white tracking-tight drop-shadow-lg">Fixtures & Results</h2>
      <a
        href="https://fulltime.thefa.com/displayTeam.html?id=58823394"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-cw-red hover:text-white font-medium flex items-center gap-1 transition-colors px-3 py-1.5 rounded-full hover:bg-white/10 border border-transparent hover:border-white/10"
      >
        Full Calendar <Calendar className="w-4 h-4" />
      </a>
    </div>
    <div className="space-y-4">
      {FIXTURES.map((fixture) => (
        <div key={fixture.id} className="relative bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex items-center justify-between hover:bg-white/10 transition-all duration-300 group shadow-lg hover:border-white/20">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cw-red to-transparent rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

          <div className="flex items-center gap-2 text-gray-400 text-xs font-medium bg-black/30 px-3 py-1.5 rounded-lg border border-white/5">
            <Calendar className="w-3 h-3" /> {fixture.date}
          </div>

          <div className="flex-1 flex items-center justify-center gap-4 md:gap-12">
            <div className="flex items-center gap-4 flex-1 justify-end text-right">
              <span className="text-white font-bold hidden md:block text-lg tracking-tight group-hover:text-cw-red transition-colors">{fixture.homeTeam}</span>
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 blur-md rounded-full"></div>
                <img src={fixture.logoHome} alt="Home" className="relative w-12 h-12 rounded-full bg-black/40 p-1.5 border border-white/10" />
              </div>
            </div>

            <div className="flex flex-col items-center min-w-[100px]">
              {fixture.status === 'Finished' ? (
                <div className="text-4xl font-black text-white tracking-wider font-mono drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                  {fixture.homeScore} <span className="text-gray-600">-</span> {fixture.awayScore}
                </div>
              ) : (
                <div className="text-xl font-bold text-white font-mono bg-white/10 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-md">
                  {fixture.time}
                </div>
              )}
              {fixture.result && (
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded mt-2 border ${fixture.result === 'Victory'
                    ? 'bg-green-500/20 text-green-400 border-green-500/30'
                    : fixture.result === 'Draw'
                      ? 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      : 'bg-red-500/20 text-red-400 border-red-500/30'
                  }`}>
                  {fixture.result}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 flex-1 justify-start text-left">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 blur-md rounded-full"></div>
                <img src={fixture.logoAway} alt="Away" className="relative w-12 h-12 rounded-full bg-black/40 p-1.5 border border-white/10" />
              </div>
              <span className="text-white font-bold hidden md:block text-lg tracking-tight group-hover:text-cw-red transition-colors">{fixture.awayTeam}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const LeagueTableSection: React.FC = () => (
  <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-white tracking-tight drop-shadow-lg">League Table</h2>
      <a
        href="https://thurlownunnleague.com/first-division-south-table/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-cw-red hover:text-white font-medium flex items-center gap-1 transition-colors px-3 py-1.5 rounded-full hover:bg-white/10 border border-transparent hover:border-white/10"
      >
        View Full Table <ChevronRight className="w-4 h-4" />
      </a>
    </div>
    <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-glass">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-gray-400 uppercase bg-black/40 font-bold tracking-wider border-b border-white/10">
          <tr>
            <th className="px-6 py-5 text-center">Pos</th>
            <th className="px-6 py-5 w-full">Club</th>
            <th className="px-4 py-5 text-center">P</th>
            <th className="px-4 py-5 text-center">GD</th>
            <th className="px-6 py-5 text-center">Pts</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {LEAGUE_TABLE_BOTTOM_5.map((row) => (
            <tr key={row.team} className={`${row.team === 'Cannons Wood' ? 'bg-gradient-to-r from-cw-red/20 to-transparent' : 'hover:bg-white/5'} transition-colors`}>
              <td className="px-6 py-5 text-center font-mono">
                <span className="text-gray-500 font-bold">{row.position}</span>
              </td>
              <td className="px-6 py-5 font-bold text-white flex items-center gap-3">
                {row.team === 'Cannons Wood' && <Shield className="w-4 h-4 text-cw-red fill-current" />}
                <span className={row.team === 'Cannons Wood' ? 'text-lg' : ''}>{row.team}</span>
              </td>
              <td className="px-4 py-5 text-center text-gray-400">{row.played}</td>
              <td className="px-4 py-5 text-center text-gray-400">{row.gd}</td>
              <td className="px-6 py-5 text-center font-bold text-white text-base">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const StatsSection: React.FC = () => (
  <div className="py-12 flex flex-col items-center justify-center text-center bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 border-dashed mt-8 animate-in zoom-in duration-500">
    <div className="p-6 bg-white/5 rounded-full mb-4">
      <BarChart3 className="w-12 h-12 text-gray-400" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">Match Statistics</h3>
    <p className="text-gray-400 max-w-md">Detailed player heatmaps, possession stats, and xG data are coming soon to the platform.</p>
  </div>
);