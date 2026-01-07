import { NextResponse, type NextRequest } from "next/server"

export async function proxy(request: NextRequest) {
  const isLoggedIn = request.cookies.get("mock_auth")?.value === "true"

  // Protect dashboard routes
  if (request.nextUrl.pathname.startsWith("/dashboard") && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Redirect to dashboard if already logged in
  if (request.nextUrl.pathname === "/login" && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
}
