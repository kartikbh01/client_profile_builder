
import Link from "next/link";
import { FilePlus2 } from "lucide-react";

import type { Profile } from "@/types/profile";
import { ProfileCard } from "./profile-card";

interface ProfileListProps {
    profiles: Profile[];
}

export function ProfileList({ profiles }: ProfileListProps) {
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
