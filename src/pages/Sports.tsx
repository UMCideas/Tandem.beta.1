import { useState, useEffect } from 'react';
import { Satellite, Search, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Sidebar = () => {
  const menuItems = [
    { name: 'CHAMPIONS L.', page: 'P101' },
    { name: 'PREMIER LEAGUE', page: 'P102' },
    { name: 'GRAND SLAMS', page: 'P103' },
    { name: 'FORMULA 1', page: 'P104' },
    { name: 'NBA', page: 'P105' },
    { name: 'NFL', page: 'P106' },
    { name: 'UFC FIGHT NIGHT', page: 'P107' },
    { name: 'MOTOGP', page: 'P108' },
    { name: 'BOXING', page: 'P109' },
    { name: 'ESPORTS', page: 'P110' },
  ];

  return (
    <aside className="w-full md:w-64 border-r border-white/10 bg-black flex flex-col font-mono">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-cyan-400 font-bold tracking-wider text-sm mb-1">QUICK INDEX</h2>
        <div className="h-0.5 w-8 bg-cyan-400"></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {menuItems.map((item) => (
          <div key={item.page} className="flex items-center justify-between px-4 py-3 border-b border-white/5 hover:bg-white/5 cursor-pointer group transition-colors">
            <span className="text-gray-400 text-xs group-hover:text-white transition-colors">{item.name}</span>
            <span className="text-yellow-400 text-xs font-bold">{item.page}</span>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-white/10 mt-auto">
        <h3 className="text-red-500 text-[10px] font-bold mb-2 uppercase">System Msg</h3>
        <div className="space-y-1 text-[10px] text-gray-500">
          <p>&gt; BANDWIDTH: 98%</p>
          <p>&gt; SIGNAL: STRONG</p>
        </div>
      </div>
    </aside>
  );
};

const NewsFeed = () => {
  const news = [
    "Transfer market record broken today in Madrid...",
    "F1 qualifying results: Shock pole position...",
    "New streaming nodes active in Asia Pacific region..."
  ];

  return (
    <div className="bg-black border border-white/10 p-4 font-mono h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-green-500 font-bold tracking-wider">BREAKING NEWS</h3>
        <span className="text-xs bg-white/10 px-1 text-gray-400">P115</span>
      </div>

      <div className="space-y-4 flex-1">
        {news.map((item, i) => (
          <div key={i} className="text-xs leading-relaxed">
            <span className="text-yellow-400 mr-2">&gt;&gt;&gt;</span>
            <span className="text-gray-300">{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-500">
        <span>UPDATED 12:04</span>
        <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse"></div>
      </div>
    </div>
  );
};

const SatelliteFeed = () => {
  return (
    <div className="bg-black border border-white/10 p-6 font-mono flex flex-col items-center justify-center text-center h-full">
      <Satellite className="w-8 h-8 text-cyan-400 mb-3 animate-pulse" />
      <h3 className="text-white font-bold tracking-widest text-sm mb-1">SATELLITE FEED</h3>
      <p className="text-[10px] text-gray-500 mb-4">SIGNAL STRENGTH: 98%</p>
      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full bg-cyan-400 w-[98%]"></div>
      </div>
    </div>
  );
};

export default function Sports() {
  return (
    <div className="min-h-screen bg-black text-white font-mono selection:bg-green-500 selection:text-black flex flex-col pt-24">
      <Navbar />

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-4 md:p-6 overflow-y-auto h-[calc(100vh-5rem)]">
          {/* Top Section Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Main Hero - Spans 2 cols */}
            <div className="lg:col-span-2 relative group cursor-pointer">
              <div className="absolute top-0 left-0 z-20 bg-primary text-white text-xs font-bold px-3 py-1">P200</div>
              <div className="absolute top-4 right-4 z-20 border border-primary text-primary text-[10px] font-bold px-2 py-0.5 flex items-center gap-2 bg-black/50 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                LIVE NOW
              </div>

              <div className="relative aspect-video bg-gray-900 border border-white/10 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2069&auto=format&fit=crop"
                  alt="Stadium"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                {/* Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>

                <div className="absolute bottom-6 left-6 z-20">
                  <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-2 text-white drop-shadow-lg">
                    FÚTBOL MUNDIAL
                  </h1>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="bg-white text-black font-bold px-1">LIVE</span>
                    <span className="text-yellow-400 font-bold">CHAMPIONS LEAGUE FINAL</span>
                    <span className="text-gray-400">WEMBLEY STADIUM</span>
                  </div>
                  <p className="mt-4 text-xs text-gray-300 max-w-md leading-relaxed border-l-2 border-primary pl-3">
                    Exclusive live coverage of the ultimate showdown. Real-time stats available on page 201.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6">
              <div className="flex-1">
                <NewsFeed />
              </div>
              <div className="h-32">
                <SatelliteFeed />
              </div>
            </div>
          </div>

          {/* Tennis Section */}
          <div className="border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-5 h-5 text-green-500" />
              <h2 className="text-xl font-bold tracking-widest text-white">TENNIS</h2>
              <span className="text-xs text-gray-500 ml-2">PAGE 300</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="relative aspect-video bg-gray-900 border border-white/10 group cursor-pointer">
                <div className="absolute top-2 left-2 z-10 bg-green-900/80 text-green-400 text-[10px] px-1 border border-green-500/30">P301</div>
                <img
                  src="https://images.unsplash.com/photo-1599586120429-48285b6a8a81?q=80&w=2069&auto=format&fit=crop"
                  alt="Tennis"
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity grayscale"
                />
                <div className="absolute bottom-0 left-0 w-full p-3 bg-black/80 border-t border-white/10">
                  <div className="text-xs font-bold text-white">WIMBLEDON HIGHLIGHTS</div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative aspect-video bg-gray-900 border border-white/10 group cursor-pointer">
                <div className="absolute top-2 left-2 z-10 bg-green-900/80 text-green-400 text-[10px] px-1 border border-green-500/30">P302</div>
                <img
                  src="https://images.unsplash.com/photo-1622163642998-1ea36744b558?q=80&w=2069&auto=format&fit=crop"
                  alt="Tennis Crowd"
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity grayscale"
                />
                <div className="absolute bottom-0 left-0 w-full p-3 bg-black/80 border-t border-white/10">
                  <div className="text-xs font-bold text-white">PLAYER INTERVIEWS</div>
                </div>
              </div>

              {/* Upcoming Matches List */}
              <div className="border border-white/10 bg-black p-4">
                <h3 className="text-green-500 font-bold text-xs tracking-wider mb-4">UPCOMING MATCHES</h3>
                <div className="space-y-3">
                  {[
                    { match: "Alcaraz vs Sinner", time: "14:00" },
                    { match: "Djokovic vs Ruud", time: "16:30" },
                    { match: "Swiatek vs Sabalenka", time: "19:00" },
                    { match: "Medvedev vs Zverev", time: "21:00" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs border-b border-white/5 pb-2 last:border-0">
                      <span className="text-gray-300">{item.match}</span>
                      <span className="text-gray-500 font-mono">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
