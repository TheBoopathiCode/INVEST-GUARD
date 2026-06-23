const MOCK_USER = {
  id: "mock-user-001",
  email: "admin@investguard.com",
  created_at: "2024-01-01T00:00:00.000Z",
}

function isLoggedIn(): boolean {
  if (typeof document === "undefined") return false
  return document.cookie.includes("investguard_session=authenticated")
}

export function createClient() {
  return {
    auth: {
      getUser: async () => {
        if (isLoggedIn()) {
          return { data: { user: MOCK_USER }, error: null }
        }
        return { data: { user: null }, error: { message: "Not authenticated" } }
      },
      signOut: async () => {
        await fetch("/api/auth/signout", { method: "POST" })
        return { error: null }
      },
    },

    from: (_table: string) => ({
      select: (_cols?: string, _opts?: any) => ({
        eq: (_col: string, _val: any) => ({
          single: async () => ({ data: null, error: null }),
          order: (_c: string, _o?: any) => ({
            limit: (_n: number) => Promise.resolve({ data: [], error: null, count: 0 }),
          }),
        }),
        ilike: (_col: string, _val: string) => ({
          limit: (_n: number) => Promise.resolve({ data: [], error: null }),
        }),
        or: (_filter: string) => ({
          eq: (_c: string, _v: any) => Promise.resolve({ data: [], error: null, count: 0 }),
          order: (_c: string, _o?: any) => ({
            limit: (_n: number) => Promise.resolve({ data: [], error: null, count: 0 }),
          }),
        }),
      }),
      insert: (_data: any) => Promise.resolve({ data: null, error: null }),
    }),
  }
}
