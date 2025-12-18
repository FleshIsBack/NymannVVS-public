import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl

    // Only run on dashboard routes
    if (pathname.startsWith('/dashboard')) {
        const token = req.cookies.get('token')?.value

        if (!token) {
            // No token → redirect to login
            const loginUrl = new URL('/nymannvvs-login', req.url)
            return NextResponse.redirect(loginUrl)
        }

        // Validate token with your API
        const apiBase = process.env.NEXT_PUBLIC_API_BASE || "https://ram-insight.com/api"

        try {
            const res = await fetch(`${apiBase}/Auth/validate`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                cache: 'no-store',
            })

            if (!res.ok) {
                const loginUrl = new URL('/nymannvvs-login', req.url)
                const response = NextResponse.redirect(loginUrl)
                response.cookies.delete('token')
                return response
            }

            return NextResponse.next()
        } catch (err) {
            console.error('Token validation error:', err)
            const loginUrl = new URL('/nymannvvs-login', req.url)
            return NextResponse.redirect(loginUrl)
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/dashboard/:path*',
    ],
}