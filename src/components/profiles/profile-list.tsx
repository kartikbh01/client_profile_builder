
import Link from "next/link";
import { FilePlus2 } from "lucide-react";

import type { ProfileCardData } from "@/types/profile";
import { ProfileCard } from "./profile-card";
import { cacheLife, cacheTag } from "next/cache";


interface ProfilesApiResponse {
    data?: ProfileCardData[];
    error?: string;
}

async function getProfiles(): Promise<ProfileCardData[]> {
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

export async function ProfileList() {
    const profiles = await getProfiles();

    if (profiles.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                <FilePlus2
                    size={40}
                    className="mx-auto text-gray-400"
                />

                <h2 className="mt-4 text-lg font-semibold text-gray-900">
                    No profiles yet
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Create your first professional profile to get started.
                </p>

                <Link
                    href="/profiles/new"
                    className="mt-6 inline-flex items-center rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-900"
                >
                    Create your first profile
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((profile) => (
                <ProfileCard
                    key={profile.id}
                    profile={profile}
                />
            ))}
        </div>
    );
}
