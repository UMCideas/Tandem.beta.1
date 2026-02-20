import { Monitor, Tv, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const devices = [
  {
    id: 'nvidia',
    name: 'Nvidia Shield',
    sub: 'AI-Enhanced Upscaling',
    icon: <Monitor className="w-12 h-12 text-white group-hover:text-primary transition-colors" />,
  },
  {
    id: 'apple',
    name: 'Apple TV 4K',
    sub: 'Dolby Vision & Atmos',
    icon: <Tv className="w-12 h-12 text-white group-hover:text-primary transition-colors" />,
  },
  {
    id: 'firetv',
    name: 'Fire TV Stick',
    sub: 'Voice Remote with Alexa',
    icon: <Smartphone className="w-12 h-12 text-white group-hover:text-primary transition-colors" />,
  },
];

export default function DeviceSupport() {
  return (
    <section className="py-24 bg-surface-dark/40 border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Watch Everywhere</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
            Stream unlimited content on your phone, tablet, laptop, and TV without paying more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {devices.map((device, index) => (
            <motion.div
              key={device.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-full h-48 glass-panel rounded-2xl flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:bg-white/5 transition-all duration-300 shadow-lg group-hover:shadow-[0_0_30px_-10px_rgba(229,9,20,0.3)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex flex-col items-center gap-4 relative z-10">
                  {device.icon}
                  <div className="text-center">
                    <div className="text-xl font-bold text-white leading-none mb-1">{device.name}</div>
                    <div className="text-[10px] text-primary font-bold uppercase tracking-widest leading-none">
                      Supported
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-white font-medium text-lg group-hover:text-primary transition-colors">
                {device.name}
              </h3>
              <p className="text-sm text-gray-500 font-mono mt-1">{device.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
