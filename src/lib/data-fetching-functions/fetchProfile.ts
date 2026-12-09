
import { notFound } from "next/navigation";
import type { Profile } from "@/types/profile";

interface ProfileApiResponse {
    message?: string;
    data?: Profile;
    error?: string;
}

// fetch a profile by id, used in /profiles/[id] and /profiles/[id]/edit 
export async function fetchProfile(id: string): Promise<Profile> {
    const appUrl = process.env.APP_URL;
    if (!appUrl) {
        throw new Error("APP_URL environment variable is not configured.");
    }
    const apiUrl = new URL(
        `/api/profiles/${encodeURIComponent(id)}`,
        appUrl
    );
    const response = await fetch(apiUrl, {
        method: "GET",
        cache: "no-store",
    });
    if (response.status === 404 || response.status === 400) {
        notFound();
    }
    if (!response.ok) {
        throw new Error("Failed to retrieve profile.");
    }

    const result: ProfileApiResponse = await response.json();
    if (!result.data) {
        throw new Error("Profile data was not returned by the API.");
    }

    return result.data;
}

// fetch profiles: used in home page to fetch profiles data in profile cards

