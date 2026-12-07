
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Profile } from "@/types/profile";
import { ProfileForm } from "@/components/profiles/profile-form";
import { ArrowLeft } from "lucide-react";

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
        <div className="mx-auto max-w-3xl">
            <Link
                href={`/profiles/${profile.id}`}
                className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
            >
                <ArrowLeft size={16} /> Back to Profile
            </Link>

            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                    Edit Profile
                </h1>

                <p className="mt-2 text-sm text-zinc-500">
                    Update the information in your profile.
                </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
                <ProfileForm initialData={profile} />
            </div>
        </div>
    );
}
