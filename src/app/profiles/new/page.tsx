
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ProfileForm } from "@/components/profiles/profile-form";

export default function NewProfilePage() {
    return (
        <div className="mx-auto max-w-3xl">
            {/* Back navigation */}
            <Link
                href="/"
                className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
            >
                <ArrowLeft size={16} />
                Back to profiles
            </Link>

            {/* Page heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                    Create New Profile
                </h1>

                <p className="mt-2 text-sm text-zinc-500">
                    Fill in the professional details to create a new profile.
                </p>
            </div>

            {/* Form container */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-8">
                <ProfileForm />
            </div>
        </div>
    );
}
