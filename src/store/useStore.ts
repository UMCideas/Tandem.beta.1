import { create } from 'zustand';

interface AppState {
  subscriptionType: 'Elite' | 'Pro' | null;
  paymentMethod: 'Credit Card' | 'Stablecoin';
  setSubscriptionType: (type: 'Elite' | 'Pro' | null) => void;
  setPaymentMethod: (method: 'Credit Card' | 'Stablecoin') => void;
  calculatePrice: (basePrice: number) => number;
}

export const useStore = create<AppState>((set, get) => ({
  subscriptionType: null,
  paymentMethod: 'Credit Card',
  setSubscriptionType: (type) => set({ subscriptionType: type }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
  calculatePrice: (basePrice) => {
    const { paymentMethod } = get();
    if (paymentMethod === 'Stablecoin') {
      return Number((basePrice * 0.85).toFixed(2)); // 15% discount
    }
    return basePrice;
  },
}));
