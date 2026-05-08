import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function POST() {
  // Temporarily disabled due to Prisma client configuration issues
  // TODO: Re-enable when Prisma client is properly configured
  return NextResponse.json({ message: 'Webhook processing temporarily disabled' })
}