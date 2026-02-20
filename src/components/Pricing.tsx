import { useState } from 'react';
import { Check, X, CreditCard, Bitcoin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import clsx from 'clsx';

const plans = [
  {
    name: 'Basic',
    price: 8.99,
    quality: 'Good',
    resolution: '720p',
    screens: 1,
    features: ['HD Quality', 'Watch on 1 screen'],
    missing: ['No 4K HDR', 'No Spatial Audio'],
  },
  {
    name: 'Standard',
    price: 13.99,
    quality: 'Great',
    resolution: '1080p',
    screens: 2,
    features: ['Full HD Quality', 'Watch on 2 screens'],
    missing: ['No 4K HDR', 'No Spatial Audio'],
  },
  {
    name: 'Premium',
    price: 17.99,
    quality: 'Best',
    resolution: '4K+HDR',
    screens: 4,
    features: ['Ultra HD (4K) + HDR', 'Watch on 4 screens', 'Spatial Audio'],
    missing: [],
    highlight: true,
  },
];

export default function Pricing() {
  const { paymentMethod, setPaymentMethod, calculatePrice } = useStore();

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-background-dark">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Choose Your Plan</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg font-light">
            No hidden costs. Downgrade or upgrade at any time.
          </p>

          {/* Payment Toggle */}
          <div className="inline-flex bg-surface-dark rounded-full p-1 border border-white/10 shadow-lg relative">
            <motion.div
              className="absolute top-1 bottom-1 bg-primary rounded-full z-0"
              initial={false}
              animate={{
                left: paymentMethod === 'Credit Card' ? '4px' : '50%',
                width: 'calc(50% - 4px)',
                x: paymentMethod === 'Credit Card' ? 0 : 0
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button
              onClick={() => setPaymentMethod('Credit Card')}
              className={clsx(
                "relative z-10 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors",
                paymentMethod === 'Credit Card' ? "text-white" : "text-gray-400 hover:text-white"
              )}
            >
              <CreditCard className="w-4 h-4" /> Credit Card
            </button>
            <button
              onClick={() => setPaymentMethod('Stablecoin')}
              className={clsx(
                "relative z-10 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors",
                paymentMethod === 'Stablecoin' ? "text-white" : "text-gray-400 hover:text-white"
              )}
            >
              <Bitcoin className="w-4 h-4" /> Stablecoin <span className="text-[10px] bg-green-500 text-black px-1.5 rounded font-black">-15%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const finalPrice = calculatePrice(plan.price);
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={clsx(
                  "relative p-8 rounded-2xl transition-all duration-300 flex flex-col",
                  plan.highlight 
                    ? "bg-surface-dark border-2 border-primary shadow-[0_0_40px_-10px_rgba(229,9,20,0.4)] scale-105 z-10" 
                    : "bg-surface-dark/50 border border-white/10 hover:border-white/20 hover:bg-surface-dark"
                )}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    Best Value
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">${finalPrice}</span>
                    {paymentMethod === 'Stablecoin' && (
                      <span className="text-sm text-gray-500 line-through decoration-primary decoration-2">${plan.price}</span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                    {plan.quality} video quality in {plan.resolution}. Watch on any phone, tablet, computer or TV.
                  </p>
                </div>

                <ul className="space-y-4 mb-8 border-t border-white/10 pt-6 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-300 text-sm font-medium">
                      <Check className="w-5 h-5 text-primary" />
                      {feature}
                    </li>
                  ))}
                  {plan.missing.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-600 text-sm">
                      <X className="w-5 h-5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={clsx(
                    "w-full py-4 rounded-xl font-bold transition-all shadow-lg active:scale-95",
                    plan.highlight
                      ? "bg-primary hover:bg-primary-hover text-white shadow-primary/25"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  )}
                >
                  Select {plan.name}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
