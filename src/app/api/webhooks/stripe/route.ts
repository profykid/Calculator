import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { stripe, PLAN_LIMITS } from '@/modules/subscriptions/stripe';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get('stripe-signature') as string;

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET || '');
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.created') {
    const sub = event.data.object;
    const customerId = sub.customer as string;
    const priceId = sub.items.data[0]?.price.id;
    const plan = priceId === process.env.STRIPE_PRO_PRICE_ID ? 'pro' : priceId === process.env.STRIPE_ENTERPRISE_PRICE_ID ? 'enterprise' : 'starter';

    const existing = await prisma.subscription.findUnique({ where: { stripeCustomerId: customerId } });
    if (existing) {
      await prisma.subscription.update({
        where: { id: existing.id },
        data: { stripeSubscriptionId: sub.id, plan }
      });

      await prisma.company.update({
        where: { id: existing.companyId },
        data: { subscriptionPlan: plan, maxDevices: PLAN_LIMITS[plan] }
      });
    }
  }

  return NextResponse.json({ received: true });
}
