import { useState } from 'react';
import {
  Play,
  Download,
  Plus,
  RefreshCw,
  Star,
  AlertTriangle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FeaturedShow = () => {
  return (
    <div className="relative rounded-xl overflow-hidden bg-surface-dark border border-white/10 mb-8 flex flex-col md:flex-row shadow-2xl">
      {/* Left Image Poster */}
      <div className="relative w-full md:w-[35%] aspect-[2/3] md:aspect-auto">
        <img
          src="https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=500&auto=format&fit=crop"
          alt="Ciber League"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded">4K UHD</span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 rounded">IMDb 8.9</span>
        </div>
        {/* Gradient fade to right */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 md:from-transparent via-black/50 md:via-black/80 to-background-dark md:to-background-dark" />
      </div>

      {/* Right Content */}
      <div className="relative w-full md:w-[65%] p-6 md:p-10 flex flex-col justify-center bg-background-dark/90 md:bg-transparent">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-2 py-1 bg-white/10 border border-white/20 text-gray-300 text-xs rounded">2024</span>
          <span className="px-2 py-1 bg-white/10 border border-white/20 text-gray-300 text-xs rounded">Action</span>
          <span className="px-2 py-1 bg-white/10 border border-white/20 text-gray-300 text-xs rounded">Sci-Fi</span>
          <span className="px-2 py-1 flex items-center gap-1 text-gray-400 text-xs">
            <span className="w-3 h-3 rounded-full border border-gray-400 flex items-center justify-center text-[8px]">🕒</span>
            45 min
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight mb-2">
          CIBER LEAGUE <span className="text-2xl text-gray-400 font-normal normal-case tracking-normal">(Season 3)</span>
        </h1>

        <div className="flex flex-wrap gap-3 mb-6">
          <span className="flex items-center gap-1 px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded border border-primary/30">
            <span className="text-[10px]">🏳️</span> Latino
          </span>
          <span className="flex items-center gap-1 px-3 py-1 bg-white/10 text-white text-xs font-bold rounded border border-white/20">
            <span className="text-[10px]">💬</span> Subtitulado
          </span>
          <span className="flex items-center gap-1 px-3 py-1 bg-white/10 text-white text-xs font-bold rounded border border-white/20">
            <span className="text-[10px]">📺</span> 1080p
          </span>
        </div>

        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 border-l-2 border-primary/50 pl-4 max-w-2xl">
          In a digitally reconstructed Seoul, elite hackers compete in the ultimate virtual arena. When the firewall breaks, the game becomes reality. A must-watch for fans of dystopian thrillers.
        </p>

        <div className="flex gap-4">
          <button className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded font-bold flex items-center gap-2 transition-colors shadow-[0_0_15px_-3px_rgba(229,9,20,0.4)] hover:scale-105 active:scale-95">
            <Play className="w-5 h-5 fill-current" />
            WATCH NOW
          </button>
          <button className="bg-white/5 hover:bg-white/10 border border-white/20 text-white px-6 py-3 rounded font-bold flex items-center gap-2 transition-colors hover:scale-105 active:scale-95">
            <Download className="w-5 h-5" />
            DOWNLOAD
          </button>
          <button className="bg-surface-dark hover:bg-white/10 border border-white/20 text-white w-12 h-12 flex items-center justify-center rounded transition-colors">
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

const LatestSeries = () => {
  const series = [
    { title: 'Infinite Loop', year: '2023', genre: 'Sci-Fi', rating: '7.5', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&q=80', tag: 'HD' },
    { title: 'Field of Rivals', year: '2024', genre: 'Drama', rating: '8.2', img: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?w=300&q=80', tag: 'CAM', tagColor: 'bg-primary' },
    { title: 'Neon Shadows', year: '2023', genre: 'Action', rating: '8.1', img: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=300&q=80', tag: 'HD' },
    { title: 'The Unknown', year: '2022', genre: 'Mystery', rating: 'N/A', img: '', tag: 'HD' }, // No cover simulation
    { title: 'Stellar Void', year: '2024', genre: 'Space', rating: '9.0', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&q=80', tag: '4K' },
    { title: 'Cyber League 2024', year: '2024', genre: 'Esports', rating: 'New', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&q=80', tag: 'HD' },
    { title: 'Dune: Chronicles', year: '2023', genre: 'Adventure', rating: '8.8', img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=300&q=80', tag: 'TS', tagColor: 'bg-white/20 text-gray-300' },
    { title: 'Resilience', year: '2024', genre: 'Drama', rating: '7.9', img: 'https://images.unsplash.com/photo-1504253163759-c23fccafe53a?w=300&q=80', tag: 'HD' },
    { title: 'Deep Blue', year: '2022', genre: 'Docu', rating: '8.5', img: '', tag: 'HD' },
    { title: 'Velocity', year: '2024', genre: 'Action', rating: '7.2', img: '', tag: 'HD' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-primary"></div>
          <h2 className="text-xl font-display font-bold text-white uppercase">LATEST SERIES</h2>
        </div>
        <button className="text-primary text-sm font-bold hover:underline">View All</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {series.map((item, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative aspect-[2/3] bg-surface-dark border border-white/10 rounded overflow-hidden mb-2">
              {item.img ? (
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-surface-dark text-gray-600 font-bold uppercase text-sm transform -rotate-12">
                  No Cover
                </div>
              )}

              <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px]">
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span className="text-white font-bold">{item.rating}</span>
              </div>

              <div className="absolute top-2 right-2">
                <span className={`${item.tagColor || 'bg-black/60 backdrop-blur border border-white/10'} text-white text-[10px] font-bold px-1.5 py-0.5 rounded`}>
                  {item.tag}
                </span>
              </div>
            </div>

            <h3 className="text-white font-bold text-sm truncate group-hover:text-primary transition-colors">{item.title}</h3>
            <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
              <span>{item.year}</span>
              <span>{item.genre}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const NewEpisodes = () => {
  const episodes = [
    { title: 'Resilience Defined', time: '2 hours ago', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&q=80', eps: 'S01E04', tags: ['Latino', 'HD'] },
    { title: 'Dark Horizon', time: '5 hours ago', img: '', eps: 'S02E12', tags: ['Sub', 'HD'] },
    { title: 'Stellar Void', time: 'Yesterday', img: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=100&q=80', eps: 'S02E01', tags: ['Eng', '4K'] },
    { title: 'Field of Rivals', time: 'Yesterday', img: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?w=100&q=80', eps: 'S01E08', tags: ['Latino', 'HD'] },
  ];

  return (
    <div className="bg-[#151515] border border-white/5 rounded-lg p-5 mb-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-display font-bold uppercase text-sm">NEW EPISODES</h3>
        <button className="text-primary hover:text-white transition-colors">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {episodes.map((ep, idx) => (
          <div key={idx} className="flex gap-4 group cursor-pointer hover:bg-white/5 p-2 rounded -mx-2 transition-colors">
            <div className="relative w-16 h-16 rounded bg-surface-dark flex-shrink-0 overflow-hidden border border-white/10">
              {ep.img ? (
                <img src={ep.img} alt={ep.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Play className="w-6 h-6 text-gray-600" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-sm text-white text-[8px] font-bold text-center py-0.5 border-t border-white/20">
                {ep.eps}
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">{ep.title}</h4>
              <p className="text-xs text-gray-500 mb-1">{ep.time}</p>
              <div className="flex gap-1.5">
                {ep.tags.map(tag => (
                  <span key={tag} className="text-[9px] bg-white/10 text-gray-300 px-1.5 py-0.5 rounded border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-xs text-primary hover:text-white font-bold text-center border-t border-white/5 transition-colors">
        View All Updates
      </button>
    </div>
  );
};

const PopularGenres = () => {
  const genres = ['Action', 'Adventure', 'Sci-Fi', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Animation'];

  return (
    <div className="bg-[#151515] border border-white/5 rounded-lg p-5 mb-6">
      <h3 className="text-white font-display font-bold uppercase text-sm mb-4">POPULAR GENRES</h3>
      <div className="flex flex-wrap gap-2">
        {genres.map(genre => (
          <button key={genre} className="px-3 py-1.5 bg-surface-dark border border-white/10 rounded text-xs text-gray-300 hover:text-white hover:border-white/30 transition-colors">
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
};

const VpnWarning = () => {
  return (
    <div className="bg-[#1a1500] border border-yellow-600/30 rounded-lg p-5 text-center shadow-[0_0_15px_-3px_rgba(202,138,4,0.1)]">
      <AlertTriangle className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
      <p className="text-yellow-500/90 text-sm font-medium mb-4">
        Please use a VPN to protect your privacy while streaming.
      </p>
      <button className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 rounded text-sm transition-colors shadow-lg">
        Get Protected
      </button>
    </div>
  );
};

export default function Series() {
  return (
    <div className="min-h-screen bg-background-dark text-white font-sans selection:bg-primary selection:text-white">
      <Navbar />

      <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Main Content Column (Left) */}
          <div className="w-full lg:w-[70%]">
            <FeaturedShow />
            <LatestSeries />
          </div>

          {/* Sidebar Column (Right) */}
          <div className="w-full lg:w-[30%]">
            <NewEpisodes />
            <PopularGenres />
            <VpnWarning />
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
