// Starting with Next.js 16, Middleware is now called Proxy to better reflect its purpose.
// The functionality remains the same.

// reference: https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs&queryGroups=package-manager&package-manager=npm#hook-up-proxy

import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
    return await updateSession(request);
}

export const config = {
    matcher: [
        /*
         * Run on application routes, but skip Next.js static assets
         * and common image files.
         */
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};