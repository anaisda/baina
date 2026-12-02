import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'

export interface SessionData {
  adminId?: string
  adminEmail?: string
  isLoggedIn?: boolean
}

const sessionOptions = {
  password: process.env.SESSION_SECRET ?? 'baina-secret-change-me-32-chars-min',
  cookieName: 'baina_admin_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax' as const,
  },
}

export async function getSession() {
  const cookieStore = await cookies()
  return getIronSession<SessionData>(cookieStore, sessionOptions)
}

export async function requireAdmin() {
  const session = await getSession()
  if (!session.isLoggedIn || !session.adminId) return null
  return session
}
