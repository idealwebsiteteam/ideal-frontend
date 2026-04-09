// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Skip if the URL is just "/"
    if (pathname === '/') return NextResponse.next()

    // Normalize the URL by replacing multiple slashes with a single slash
    const cleanedPathname = pathname.replace(/\/{2,}/g, '/')

    // If the cleaned pathname is different, redirect
    if (cleanedPathname !== pathname) {
        const url = request.nextUrl.clone()
        url.pathname = cleanedPathname
        return NextResponse.redirect(url)
    }

    return NextResponse.next()
}

// Optional: Configure paths to match
export const config = {
    matcher: '/:path*',
}