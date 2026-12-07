
import { ProfileList } from "@/components/profiles/profile-list";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";


export default async function HomePage() {
    return (
        <div className="space-y-8 py-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-zinc-900">
                        My Profiles
                    </h1>
                    <p className="mt-1 text-sm text-zinc-500">
                        Create and manage your client profiles.
                    </p>
                </div>
                <Link
                    href="/profiles/new"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                    <Plus size={18} />
                    Create New Profile
                </Link>
            </div>
            <Suspense fallback={<div className="animate-pulse">Loading profiles...</div>}> {/* implement skeleton loading UI here */}
                <ProfileList />
            </Suspense>
        </div>
    );
}
