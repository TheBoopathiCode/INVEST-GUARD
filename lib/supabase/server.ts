import { cookies } from "next/headers"

// ─── Hardcoded mock data ─────────────────────────────────────────────────────
export const MOCK_USER = {
  id: "mock-user-001",
  email: "admin@investguard.com",
  created_at: "2024-01-01T00:00:00.000Z",
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
}

export const MOCK_PROFILE = {
  id: "mock-user-001",
  display_name: "Admin",
  is_admin: false,
  preferred_language: "en",
  email_alerts: true,
  weekly_reports: false,
}

// ─── Chainable mock query builder ────────────────────────────────────────────
class MockQueryBuilder implements PromiseLike<{ data: any; error: null; count: number }> {
  private _listData: any[]
  private _singleData: any
  private _count: number

  constructor(listData: any[] = [], singleData: any = null, count = 0) {
    this._listData = listData
    this._singleData = singleData
    this._count = count
  }

  select(_cols?: string, _opts?: any): this { return this }
  eq(_col: string, _val: any): this { return this }
  neq(_col: string, _val: any): this { return this }
  ilike(_col: string, _val: string): this { return this }
  or(_filter: string): this { return this }
  order(_col: string, _opts?: any): this { return this }
  limit(_n: number): this { return this }
  gte(_col: string, _val: any): this { return this }
  lte(_col: string, _val: any): this { return this }
  insert(_data: any): this { return this }
  update(_data: any): this { return this }
  delete(): this { return this }

  async single() {
    return { data: this._singleData, error: null }
  }

  then<T = { data: any; error: null; count: number }>(
    resolve?: ((value: { data: any; error: null; count: number }) => T | PromiseLike<T>) | null,
    reject?: any
  ): PromiseLike<T> {
    return Promise.resolve({
      data: this._listData,
      error: null,
      count: this._count,
    }).then(resolve as any, reject)
  }
}

// ─── Mock Supabase client factory ────────────────────────────────────────────
export async function createClient() {
  const cookieStore = await cookies()
  const isAuthenticated = cookieStore.get("investguard_session")?.value === "authenticated"

  return {
    auth: {
      getUser: async () => {
        if (isAuthenticated) {
          return { data: { user: MOCK_USER }, error: null }
        }
        return { data: { user: null }, error: { message: "Not authenticated" } }
      },
      signOut: async () => ({ error: null }),
    },

    from: (table: string) => {
      // Return profile mock for profiles table, empty list for everything else
      if (table === "profiles") {
        return new MockQueryBuilder([], MOCK_PROFILE, 0)
      }
      return new MockQueryBuilder([], null, 0)
    },
  }
}

export const createServerClient = createClient
