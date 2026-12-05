
import "server-only";

/**
 * Configuration required to communicate with Supabase.
 *
 * These environment variables are intentionally accessed only
 * on the server because the secret key must never reach the browser.
 */
function getSupabaseConfig() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseSecretKey) {
        throw new Error(
            "Missing Supabase environment variables. Check your .env.local file."
        );
    }

    return {
        url: supabaseUrl.replace(/\/+$/, ""),
        secretKey: supabaseSecretKey,
    };
}

/**
 * Makes a request to the Supabase REST API.
 *
 * @param path - REST resource path, e.g. "profiles"
 * @param options - Standard fetch options
 *
 * @returns Parsed JSON response, or undefined for empty responses.
 */

export async function supabaseFetch<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {
    const { url, secretKey } = getSupabaseConfig();

    // Build request headers without allowing callers to override
    // the server-side API key.
    const headers = new Headers(options.headers);

    headers.set("apikey", secretKey);
    headers.set("Accept", "application/json");

    // Avoid accidentally using cached database responses.
    const response = await fetch(
        `${url}/rest/v1/${path.replace(/^\/+/, "")}`,
        {
            ...options,
            headers,
            cache: "no-store",
        }
    );

    const responseText = await response.text();

    if (!response.ok) {
        // Keep the upstream error available for server-side debugging.
        // Route Handlers should return a safe, generic error to clients.
        throw new Error(
            `Supabase REST API error (${response.status}): ${responseText}`
        );
    }

    if (!responseText) {
        return undefined as T;
    }

    return JSON.parse(responseText) as T;
}
