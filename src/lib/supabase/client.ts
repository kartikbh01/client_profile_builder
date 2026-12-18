// reference: https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=package-manager&package-manager=npm&queryGroups=framework&framework=nextjs&queryGroups=environment&environment=server
// configuration rquired for Supabase client to use cookies. 

// Client Component client - To access Supabase from Client Components, which run in the browser.
// Server Component client - To access Supabase from Server Components, Server Actions, and Route Handlers, which run only on the server.

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );
}
