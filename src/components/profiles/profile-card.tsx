
import Link from "next/link";
import {
    Eye,
    Pencil,
    Trash2,
    MapPin,
    CalendarDays,
} from "lucide-react";

import type { Profile } from "@/types/profile";

interface ProfileCardProps {
    profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
    const updatedDate = new Date(
        profile.updated_at
    ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    return (
        <article className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-neutral-200 hover:shadow-md">
            {/* Profile identity */}
            <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-lg font-semibold text-zinc-700">
                    {profile.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="truncate font-semibold text-gray-900">
                        {profile.name}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        {profile.role}
                    </p>
                </div>
            </div>

            {/* Profile information */}
            <div className="mt-5 space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                    <MapPin size={16} className="shrink-0 text-gray-400" />
                    <span>{profile.place}</span>
                </div>



                <div className="flex items-center gap-2">
                    <CalendarDays
                        size={16}
                        className="shrink-0 text-gray-400"
                    />
                    <span>Updated {updatedDate}</span>
                </div>
            </div>


            {/* Actions */}
            <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4">
                <Link
                    href={`/profiles/${profile.id}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
                >
                    <Eye size={16} />
                    View
                </Link>

                <Link
                    href={`/profiles/${profile.id}/edit`}
                    aria-label={`Edit ${profile.name}`}
                    className="flex items-center justify-center rounded-lg border border-zinc-200 p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"                >
                    <Pencil size={17} />
                </Link>

                <button
                    type="button"
                    disabled
                    aria-label={`Delete ${profile.name} (available in a later phase)`}
                    title="Delete functionality will be implemented later"
                    className="flex cursor-not-allowed items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-300"
                >
                    <Trash2 size={17} />
                </button>
            </div>
        </article>
    );
}
