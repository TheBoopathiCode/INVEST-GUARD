import { NextResponse, type NextRequest } from "next/server"

const MOCK_EMAIL = "admin@investguard.com"
const MOCK_PASSWORD = "Admin@123"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
      const response = NextResponse.json({ success: true })
      response.cookies.set("investguard_session", "authenticated", {
        httpOnly: false, // Allow JS to read for client-side checks
        secure: false,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      })
      return response
    }

    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
