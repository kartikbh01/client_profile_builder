
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Profile } from "@/types/profile";
import { ProfileTemplate } from "../profile-template";
import { Suspense } from "react";
import { ArrowLeft, Download, Pencil } from "lucide-react";

interface ProfileDetailPageProps {
    params: Promise<{ id: string }>;
}

interface ProfileApiResponse {
    message?: string;
    data?: Profile;
    error?: string;
}

async function fetchProfile(id: string): Promise<Profile> {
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
    console.log(response)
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

export default async function ProfileDetailPage({
    params,
}: ProfileDetailPageProps) {
    const { id } = await params;

    const profile = await fetchProfile(id);

    return (
        <div className="space-y-6 py-8">

            <div className="flex items-center justify-between gap-4">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                >
                    <ArrowLeft size={16} />
                    Back to Dashboard
                </Link>

                <div className="flex items-center gap-3">
                    <Link
                        href={`/profiles/${profile.id}/edit`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                    >
                        <Pencil size={15} />
                        Edit Profile
                    </Link>

                    <a
                        href={`/api/profiles/${profile.id}/pdf`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                    >
                        <Download size={16} />
                        Download PDF
                    </a>
                </div>
            </div>


            <div className="overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
                <Suspense fallback={<div>Loading profile...</div>}>
                    <ProfileTemplate profile={profile} />
                </Suspense>
            </div>
        </div>
    );
}
