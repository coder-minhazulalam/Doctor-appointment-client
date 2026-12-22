// Auth is enforced client-side (DashboardGuard) because the JWT cookie is
// set by the Railway backend domain and is not readable here on Vercel.
export function middleware() {}
export const config = { matcher: [] }
