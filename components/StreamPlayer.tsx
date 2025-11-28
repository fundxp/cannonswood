import React, { useState } from 'react';
import { Play, Volume2, Maximize, Settings, Radio, Video, Heart, Share2, Info, VideoOff } from 'lucide-react';

const StreamPlayer: React.FC = () => {
  const [activeCam, setActiveCam] = useState<'veo' | 'pitch'>('veo');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // Logo as default image
  const logoImage = "https://drive.google.com/uc?export=view&id=1yWndE5gUDHB_ZbSMHlhge8K2JYo7sY7M";
  // Stream feeds (mock)
  const veoImage = "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=2831&auto=format&fit=crop"; 
  const pitchImage = "https://images.unsplash.com/photo-1574629810360-7efbbe4384d4?q=80&w=2960&auto=format&fit=crop";

  // If playing, show the 'feed', if not playing (offline), show the logo
  const backgroundImage = isPlaying 
    ? (activeCam === 'veo' ? veoImage : pitchImage) 
    : logoImage;

  return (
    <div 
        className="flex flex-col h-full relative group select-none bg-black"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
    >
      {/* Main Video Area */}
      <div className="relative flex-1 overflow-hidden flex items-center justify-center bg-black">
        {/* Main Background Image */}
        <div 
            className={`absolute inset-0 transition-all duration-700 ${isPlaying ? 'bg-cover' : 'bg-contain bg-no-repeat'}`}
            style={{ 
                backgroundImage: `url(${backgroundImage})`,
                backgroundPosition: 'center',
                transform: isPlaying ? 'scale(1.0)' : 'scale(0.8)', // Scale down logo slightly
                opacity: isPlaying ? 1 : 0.8
            }}
        />
        
        {/* Dynamic Vignette Overlay - darker when offline */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none ${isPlaying ? 'opacity-80' : 'opacity-100'}`} />

        {/* Play/Pause Center Button */}
        <div 
            className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer" 
            onClick={() => setIsPlaying(!isPlaying)}
        >
            {!isPlaying && (
                <div className="w-24 h-24 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.5)] hover:scale-110 hover:bg-cw-red/80 transition-all duration-300 group/play">
                    <Play className="w-10 h-10 text-white ml-2 fill-white group-hover/play:scale-110 transition-transform" />
                </div>
            )}
        </div>

        {/* Top Floating Bar: Status & Cam Switcher */}
        <div className={`absolute top-6 left-6 right-6 flex justify-between items-start transition-all duration-500 ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <div className="flex items-center gap-3">
                {/* Offline Badge */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-xs font-bold tracking-widest uppercase shadow-glow ring-1 ring-white/20 transition-colors ${isPlaying ? 'bg-red-600/90' : 'bg-gray-700/50'}`}>
                    <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-white animate-pulse' : 'bg-gray-400'}`} />
                    {isPlaying ? 'LIVE' : 'OFFLINE'}
                </div>
            </div>

            {/* Glass Pill Switcher */}
            <div className="flex bg-black/40 backdrop-blur-xl rounded-full p-1 border border-white/10 shadow-lg">
                <button 
                    onClick={(e) => { e.stopPropagation(); setActiveCam('veo'); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        activeCam === 'veo' 
                        ? 'bg-gradient-to-r from-cw-red to-red-700 text-white shadow-glow' 
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                >
                    <Video className="w-3 h-3" />
                    VEO
                </button>
                <button 
                    onClick={(e) => { e.stopPropagation(); setActiveCam('pitch'); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        activeCam === 'pitch' 
                        ? 'bg-gradient-to-r from-cw-red to-red-700 text-white shadow-glow' 
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                >
                    <Radio className="w-3 h-3" />
                    Pitch
                </button>
            </div>
        </div>

        {/* Bottom Floating Control Bar */}
        <div className={`absolute bottom-6 left-6 right-6 transition-all duration-500 ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 p-4 shadow-glass">
            
            {/* Progress Bar (Disabled style when offline) */}
            <div className="w-full bg-white/5 h-1.5 rounded-full mb-4 cursor-pointer hover:h-2 transition-all group/progress overflow-hidden">
                <div 
                  className={`h-full rounded-full relative shadow-[0_0_10px_rgba(200,16,46,0.8)] ${isPlaying ? 'bg-cw-red w-[98%]' : 'bg-gray-600 w-0'}`}
                >
                    {isPlaying && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg scale-0 group-hover/progress:scale-100 transition-transform" />}
                </div>
            </div>
            
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-cw-red transition-colors hover:scale-110 transform duration-200">
                        <Play className={`w-6 h-6 ${isPlaying ? 'fill-current' : ''}`} />
                    </button>
                    <div className={`group/vol flex items-center gap-3 ${!isPlaying && 'opacity-50 pointer-events-none'}`}>
                        <button className="text-white hover:text-gray-300">
                            <Volume2 className="w-5 h-5" />
                        </button>
                        <div className="w-0 overflow-hidden group-hover/vol:w-24 transition-all duration-300">
                            <div className="h-1 bg-white/20 rounded-full w-20">
                                <div className="h-full w-3/4 bg-white rounded-full relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono border-l border-white/10 pl-6">
                         <span className={`${isPlaying ? 'text-cw-red' : 'text-gray-500'} font-bold`}>
                            {isPlaying ? 'LIVE' : 'OFFLINE'}
                         </span>
                         <span className="text-gray-400">
                            {isPlaying ? '00:42:15' : '--:--:--'}
                         </span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                   <button className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Stream Info Bar - Glass effect connecting to player */}
      <div className="p-5 bg-white/5 backdrop-blur-3xl border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                 <h2 className="text-xl text-white font-bold tracking-tight">Cannons Wood <span className="text-gray-500 font-light mx-1">vs</span> Newbury Forest</h2>
                 <span className="px-2 py-0.5 rounded-md bg-white/10 text-cw-red text-[10px] uppercase font-bold tracking-widest border border-white/10">League</span>
              </div>
              <p className="text-gray-400 text-xs">Matchday 24 • First Division South</p>
          </div>
          
          <div className="flex gap-3">
              <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-all border border-white/5 hover:border-white/20 flex items-center gap-2">
                  <Share2 className="w-4 h-4" /> 
                  Share
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-cw-red to-red-700 hover:to-red-600 text-white text-sm font-bold rounded-xl transition-all shadow-glow flex items-center gap-2 border border-white/10">
                  <Heart className="w-4 h-4 fill-current" />
                  Support
              </button>
          </div>
      </div>
    </div>
  );
};

export default StreamPlayer;