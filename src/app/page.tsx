
import Link from "next/link";
import { Plus, Users } from "lucide-react";

import { ProfileList } from "@/components/profiles/profile-list";
import { mockProfiles } from "@/lib/mock-data/profiles";

export default function HomePage() {
    return (
        <>
            {/* Dashboard heading */}
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        My Profiles
                    </h1>

                    <p className="mt-2 text-sm text-gray-500 sm:text-base">
                        Create and manage your professional client profiles.
                    </p>
                </div>

                <Link
                    href="/profiles/new"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"                >
                    <Plus size={18} />
                    Create New Profile
                </Link>
            </section>



            {/* Profile collection */}
            <section className="mt-10">

                <ProfileList profiles={mockProfiles} />
            </section>
        </>
    );
}
