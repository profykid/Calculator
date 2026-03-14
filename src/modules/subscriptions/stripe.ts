import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20.acacia'
});

export const PLAN_LIMITS: Record<string, number> = {
  starter: 50,
  pro: 200,
  enterprise: 999999
};
