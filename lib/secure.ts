import { getServerSession } from 'next-auth'
import { authOptions } from './auth'

export async function requireRole(roles: Array<'admin' | 'moderator'>) {
  const session = await getServerSession(authOptions as any)
  const role = (session as any)?.user?.role as string | undefined
  if (!role || !roles.includes(role as any)) {
    throw Object.assign(new Error('Forbidden'), { status: 403 })
  }
  return session!
}
