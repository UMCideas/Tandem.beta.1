import { motion } from 'framer-motion';

const channels = [
  {
    id: 1,
    title: 'Sports',
    subtitle: 'Premier League, NBA, F1',
    badge: 'Live',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1935&auto=format&fit=crop',
    color: 'bg-primary',
  },
  {
    id: 2,
    title: 'Cinema',
    subtitle: 'Blockbusters & Indies',
    badge: 'New Release',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop',
    color: 'bg-blue-500',
  },
  {
    id: 3,
    title: 'Series',
    subtitle: 'Originals & Classics',
    badge: 'Trending #1',
    image: 'https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-purple-500',
  },
  {
    id: 4,
    title: 'Documentaries',
    subtitle: 'Nature, History, Tech',
    badge: '4K HDR',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
    color: 'bg-green-500',
  },
];

export default function ContentChannels() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto -mt-32 relative z-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">Content Channels</h2>
        <div className="flex gap-2">
          <div className="h-1 w-8 bg-primary rounded-full" />
          <div className="h-1 w-2 bg-white/20 rounded-full" />
          <div className="h-1 w-2 bg-white/20 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {channels.map((channel, index) => (
          <motion.div
            key={channel.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer border border-white/5 bg-surface-dark shadow-2xl hover:shadow-[0_0_30px_-10px_rgba(229,9,20,0.3)] transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-90" />
            
            <img
              src={channel.image}
              alt={channel.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />

            <div className="absolute top-4 left-4 z-20">
              <span className={`px-2 py-1 ${channel.color} text-white text-[10px] font-bold uppercase tracking-wider rounded-sm shadow-lg`}>
                {channel.badge}
              </span>
            </div>

            <div className="absolute bottom-0 left-0 p-6 w-full z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                {channel.title}
              </h3>
              <p className="text-gray-400 text-xs mb-3 font-medium tracking-wide">
                {channel.subtitle}
              </p>
              <div className="w-full h-0.5 bg-white/10 group-hover:bg-primary transition-colors duration-500" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
