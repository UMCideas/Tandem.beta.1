import { useState, useEffect } from 'react';
import { Play, Info, Star, Clock, Calendar, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Sample movie data to match the screenshot style
const movies = [
  {
    id: 1,
    title: "DUNE: PART TWO",
    image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1974&auto=format&fit=crop", // Desert landscape placeholder
    year: "2024",
    duration: "2h 46m",
    rating: "8.8",
    quality: "4K",
    tags: ["Sci-Fi", "Action"]
  },
  {
    id: 2,
    title: "OPPENHEIMER",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop", // Atomic/space placeholder
    year: "2023",
    duration: "3h 0m",
    rating: "8.6",
    quality: "4K",
    tags: ["Drama", "History"]
  },
  {
    id: 3,
    title: "THE BATMAN",
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=2028&auto=format&fit=crop", // Dark city placeholder
    year: "2022",
    duration: "2h 56m",
    rating: "7.8",
    quality: "4K HDR",
    tags: ["Action", "Crime"]
  },
  {
    id: 4,
    title: "INTERSTELLAR",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2011&auto=format&fit=crop", // Space placeholder
    year: "2014",
    duration: "2h 49m",
    rating: "8.6",
    quality: "4K",
    tags: ["Sci-Fi", "Drama"]
  },
  {
    id: 5,
    title: "BLADE RUNNER 2049",
    image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=1974&auto=format&fit=crop", // Neon city placeholder
    year: "2017",
    duration: "2h 44m",
    rating: "8.0",
    quality: "4K",
    tags: ["Sci-Fi", "Mystery"]
  },
  {
    id: 6,
    title: "JOHN WICK: CHAPTER 4",
    image: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=1974&auto=format&fit=crop", // Dark action placeholder
    year: "2023",
    duration: "2h 49m",
    rating: "7.7",
    quality: "4K HDR",
    tags: ["Action", "Thriller"]
  },
  {
    id: 7,
    title: "SPIDER-MAN: ACROSS THE SPIDER-VERSE",
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1974&auto=format&fit=crop", // Marvel placeholder
    year: "2023",
    duration: "2h 20m",
    rating: "8.7",
    quality: "4K",
    tags: ["Animation", "Action"]
  },
  {
    id: 8,
    title: "THE MATRIX",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop", // Matrix code placeholder
    year: "1999",
    duration: "2h 16m",
    rating: "8.7",
    quality: "4K",
    tags: ["Sci-Fi", "Action"]
  }
];

const MovieCard = ({ movie, index }: { key?: number | string, movie: typeof movies[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative rounded-xl overflow-hidden aspect-[2/3] cursor-pointer bg-surface-light border border-white/5 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_-5px_rgba(229,9,20,0.3)]"
    >
      {/* Poster Image */}
      <img
        src={movie.image}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Quality Badge */}
      <div className="absolute top-3 right-3 z-20">
        <span className="bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white border border-white/10 shadow-lg">
          {movie.quality}
        </span>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-5">

        {/* Play Button - Center (appears on hover) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-primary/90 text-white flex items-center justify-center transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-100 shadow-[0_0_20px_rgba(229,9,20,0.5)]">
            <Play className="w-6 h-6 ml-1 fill-current" />
          </div>
        </div>

        {/* Content Details */}
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
          <div className="flex items-center gap-2 mb-2 text-xs font-medium text-gray-300">
            <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-current" /> {movie.rating}</span>
            <span className="w-1 h-1 rounded-full bg-gray-500" />
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {movie.year}</span>
            <span className="w-1 h-1 rounded-full bg-gray-500" />
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {movie.duration}</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-2 leading-tight uppercase font-display tracking-tight">
            {movie.title}
          </h3>

          <div className="flex gap-2">
            {movie.tags.map(tag => (
              <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-white/10 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Films() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Action', 'Sci-Fi', 'Drama', 'Comedy', 'Thriller', 'Animation'];

  return (
    <div className="min-h-screen bg-background-dark text-white font-sans selection:bg-primary selection:text-white pt-24 pb-12">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase font-display tracking-tighter mb-2">
              Movies <span className="text-primary">.</span>
            </h1>
            <p className="text-gray-400 font-medium">Explore our vast library of blockbuster hits and exclusive cinematic experiences in 4K UHD.</p>
          </div>

          {/* Categories / Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeCategory === category
                  ? 'bg-primary text-white shadow-[0_0_15px_-3px_rgba(229,9,20,0.4)]'
                  : 'bg-surface-light text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Movie (Hero-style banner just for the top of the movies page) */}
        <div className="relative w-full aspect-[21/9] md:aspect-[3/1] rounded-2xl overflow-hidden mb-12 group cursor-pointer border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop"
            alt="Featured Movie"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

          <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-white">Featured Premiere</span>
          </div>

          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase font-display tracking-tighter mb-4 leading-none">
              THE LAST<br />SAMURAI
            </h2>
            <p className="text-gray-300 hidden md:block mb-6 text-sm md:text-base max-w-xl">
              An American military advisor embraces the Samurai culture he was hired to destroy after he is captured in battle.
            </p>
            <div className="flex gap-4">
              <button className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded text-sm font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_-5px_rgba(229,9,20,0.6)] hover:scale-105">
                <Play className="fill-current w-4 h-4" /> Watch Now
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded text-sm font-bold flex items-center gap-2 transition-all">
                <Info className="w-4 h-4" /> Details
              </button>
            </div>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Trending Now <ChevronRight className="w-5 h-5 text-primary" />
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {movies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>

      </main>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
