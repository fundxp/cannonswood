import React, { useState } from 'react';
import Navbar from './components/Navbar';
import StreamPlayer from './components/StreamPlayer';
import ChatInterface from './components/ChatInterface';
import { NewsSection, FixturesSection, LeagueTableSection, StatsSection } from './components/ContentSections';
import RSSFeedWidget from './components/RSSFeedWidget';
import { Twitter, Instagram, Facebook, Youtube } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  // Handle navigation with external links
  const handleNavigation = (tab: string) => {
    if (tab === 'fixtures') {
      window.open('https://fulltime.thefa.com/displayTeam.html?id=58823394', '_blank');
    } else if (tab === 'table') {
      window.open('https://thurlownunnleague.com/first-division-south-table/', '_blank');
    } else if (tab === 'stats') {
      window.open('https://fulltime.thefa.com/displayTeam.html?id=58823394#tab-2', '_blank');
    } else {
      setActiveTab(tab);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'news':
        return (
          <div className="py-8">
            <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-lg mb-8">Latest News</h2>
            <RSSFeedWidget variant="magazine" />
          </div>
        );
      case 'fixtures':
        return <FixturesSection />;
      case 'table':
        return <LeagueTableSection />;
      case 'stats':
        return <StatsSection />;
      default:
        return (
          <>
            <FixturesSection />
            <NewsSection />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LeagueTableSection />
              {/* Promo Box - Glass Style */}
              <div className="py-8">
                <div className="h-full relative overflow-hidden rounded-3xl border border-white/10 shadow-glass group">
                  <div className="absolute inset-0 bg-gradient-to-br from-cw-red/90 to-black/90 backdrop-blur-xl"></div>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>

                  {/* Decorative Glow */}
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/20 blur-[80px] rounded-full pointer-events-none group-hover:bg-white/30 transition-all duration-700"></div>

                  <div className="relative z-10 p-8 flex flex-col justify-center h-full">
                    <h3 className="text-3xl font-extrabold text-white mb-3 tracking-tight">Become an Ultra</h3>
                    <p className="text-white/80 mb-8 font-medium leading-relaxed">The season pass unlocks access to every home game + more benefits coming soon.</p>
                    <a
                      href="https://zaap.bio/cannonswood"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start px-8 py-3 bg-white text-cw-red font-bold rounded-xl shadow-lg hover:scale-105 hover:shadow-glow transition-all duration-300"
                    >
                      Only £40
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-cw-dark text-gray-200 font-sans selection:bg-cw-red selection:text-white relative overflow-x-hidden">

      {/* Ambient Background - Creates depth for glass effect */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cw-red/10 rounded-full blur-[120px] animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-cw-charcoal/40 rounded-full blur-[100px]"></div>
        {/* Noise overlay for texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      <div className="relative z-10">
        <Navbar activeTab={activeTab} setActiveTab={handleNavigation} />

        {/* Hero / Stream Section - Hidden on News page */}
        {activeTab !== 'news' && (
          <div className="max-w-[1400px] mx-auto p-4 lg:p-8">
            <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[70vh] min-h-[600px]">
              {/* Main Player Container - Liquid Glass Effect */}
              <div className="w-full lg:w-3/4 rounded-3xl overflow-hidden shadow-glass ring-1 ring-white/10 bg-black/40 backdrop-blur-sm aspect-video lg:aspect-auto flex flex-col">
                <StreamPlayer />
              </div>

              {/* Chat Sidebar Container - Liquid Glass Effect */}
              <div className="w-full lg:w-1/4 h-[500px] lg:h-full rounded-3xl overflow-hidden shadow-glass ring-1 ring-white/10 bg-black/20 backdrop-blur-md border border-white/5">
                <ChatInterface />
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <main className="max-w-[1400px] mx-auto px-4 lg:px-8 pb-16">
          {renderContent()}
        </main>

        {/* Footer */}
        <footer className="relative mt-12 border-t border-white/5 bg-black/40 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto px-4 py-12 text-center">
            <div className="flex justify-center gap-8 mb-8">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="p-3 rounded-full bg-white/5 hover:bg-cw-red hover:text-white hover:shadow-glow text-gray-400 transition-all duration-300 border border-white/5">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-gray-500 text-sm mb-4">© 2024 Cannons Wood Football Club. All rights reserved.</p>
            <div className="flex justify-center gap-6 text-xs text-gray-600 font-medium tracking-wide uppercase">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;