import { ProfileCardData } from "@/types/profile";
import { cacheLife, cacheTag } from "next/cache";
interface ProfilesApiResponse {
    data?: ProfileCardData[];
    error?: string;
}

export async function fetchProfiles(): Promise<ProfileCardData[]> {
    // cache the "profiles" data used in home page.
    "use cache";
    cacheLife("minutes");
    // default parameters:
    // stale: 5 mins(reuse the cached value without checking the server)
    // revalidate: 1 min (After 1 min, the next server request triggers a background refresh while serving the cached value)

    cacheTag("profiles");
    const appUrl = process.env.APP_URL;
    if (!appUrl) {
        throw new Error("APP_URL is not configured.");
    }
    const apiUrl = new URL("/api/profiles", appUrl);
    const response = await fetch(apiUrl, {
        method: "GET",
    });
    if (!response.ok) {
        throw new Error("Failed to retrieve profiles.");
    }
    const result: ProfilesApiResponse = await response.json();
    return result.data ?? [];
}