
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Profile } from "@/types/profile";
import { ProfileForm } from "@/components/profiles/profile-form";

interface EditProfilePageProps {
    params: Promise<{ id: string }>;
}

interface ProfileApiResponse {
    data?: Profile;
    error?: string;
}

async function fetchProfile(id: string): Promise<Profile> {
    const appUrl = process.env.APP_URL;

    if (!appUrl) {
        throw new Error("APP_URL is not configured.");
    }

    const apiUrl = new URL(
        `/api/profiles/${encodeURIComponent(id)}`,
        appUrl
    );

    const response = await fetch(apiUrl, {
        method: "GET",
        cache: "no-store",
    });

    if (response.status === 400 || response.status === 404) {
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

export default async function EditProfilePage({
    params,
}: EditProfilePageProps) {
    const { id } = await params;

    const profile = await fetchProfile(id);

    return (
        <div className="mx-auto max-w-3xl space-y-6 py-8">
            <div className="space-y-2">
                <Link
                    href={`/profiles/${profile.id}`}
                    className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
                >
                    ← Back to Profile
                </Link>

                <div>
                    <h1 className="text-2xl font-semibold text-zinc-900">
                        Edit Profile
                    </h1>

                    <p className="mt-1 text-sm text-zinc-500">
                        Update the information in your profile.
                    </p>
                </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">

                <ProfileForm initialData={profile} />
            </div>
        </div>
    );
}
