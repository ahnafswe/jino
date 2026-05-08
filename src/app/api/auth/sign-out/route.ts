import { NextResponse } from 'next/server'
import { clearUserSessionCookie } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST() {
  try {
    // Clear user session cookie
    await clearUserSessionCookie()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in sign-out:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}