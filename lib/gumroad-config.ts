// lib/gumroad-config.ts

export const GUMROAD_PRODUCTS = {
  starter: {
    id: 'botrixstarter',
    url: 'https://xbotrix.gumroad.com/l/botrixstarter',
    price: 14.99,
    currency: 'USD',
  },
  pro: {
    id: 'BotRixProPlan',
    url: 'https://xbotrix.gumroad.com/l/BotRixProPlan',
    price: 29.99,
    currency: 'USD',
  },
  business: {
    id: 'BotRixBusinessPlan',
    url: 'https://xbotrix.gumroad.com/l/BotRixBusinessPlan',
    price: 69.99,
    currency: 'USD',
  },
};

// معلومات الأسعار بعملات مختلفة
export const PRICING_CONVERTER = {
  USD: 1,
  SAR: 3.75,
  AED: 3.67,
  EGP: 30.0,
  AED: 3.67,
};

export function convertPrice(usdPrice: number, currency: string): number {
  const rate = PRICING_CONVERTER[currency as keyof typeof PRICING_CONVERTER] || 1;
  return usdPrice * rate;
}