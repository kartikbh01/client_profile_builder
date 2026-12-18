

// reference: https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs&queryGroups=package-manager&package-manager=npm#hook-up-proxy

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },

                setAll(cookiesToSet, headers) {
                    // Update the incoming request cookies.
                    cookiesToSet.forEach(({ name, value }) => {
                        request.cookies.set(name, value);
                    });

                    // Rebuild the response with the updated request.
                    supabaseResponse = NextResponse.next({
                        request,
                    });

                    // Send refreshed cookies back to the browser.
                    cookiesToSet.forEach(({ name, value, options }) => {
                        supabaseResponse.cookies.set(name, value, options);
                    });

                    // Preserve headers supplied by Supabase.
                    Object.entries(headers).forEach(([key, value]) => {
                        supabaseResponse.headers.set(key, value);
                    });
                },
            },
        }
    );

    // Verify the JWT and refresh the session if needed.
    await supabase.auth.getClaims();

    return supabaseResponse;
}