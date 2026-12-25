
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { ProfileForm } from "@/app/profiles/forms/profile-form";
import FallbackUI from "@/components/ui/fallbackUI";
import { PROFILE_TEMPLATES } from "@/types/profile";

interface NewProfilePageProps {
    searchParams: Promise<{ template?: string | string[] }>;
}

async function NewProfileForm({ searchParams }: NewProfilePageProps) {
    const { template } = await searchParams;

    if (template !== PROFILE_TEMPLATES.TEMPLATE_1 && template !== PROFILE_TEMPLATES.TEMPLATE_2) {
        redirect(`/profiles/new?template=${PROFILE_TEMPLATES.TEMPLATE_1}`);
    }

    return <ProfileForm key={template} template={template} />;
}

export default function NewProfilePage({ searchParams }: NewProfilePageProps) {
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

            <Suspense fallback={<FallbackUI text="profile form" />}>
                <NewProfileForm searchParams={searchParams} />
            </Suspense>
        </div>
    );
}
