import { type NextRequest } from 'next/server'
import { updateSession } from './utils/supabase/middleware'

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - signup (signup page)
     * - auth/inbox (inbox confirmation page)
     * - auth/inbox-reset-password (reset password confirmation page)
     * - auth/update-email (email update confirmation page)
     * - auth/confirm (email verification route)
     * - account/update-password (password reset landing page)
     * - verify (phone verification page)
     * - reset-password (password reset request page)
     * - error (error page)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|signup|auth/inbox|auth/inbox-reset-password|auth/update-email|auth/confirm|account/update-password|verify|reset-password|error|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}