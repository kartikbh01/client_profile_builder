

import { ProfileForm } from "@/app/profiles/forms/profile-form";
import { BackButton } from "../../components/navigateBack";
import { Suspense } from "react";
import FallbackUI from "@/components/ui/fallbackUI";
import { fetchProfile } from "@/lib/data-fetching-functions/fetchProfile";

interface EditProfilePageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProfilePage({
    params,
}: EditProfilePageProps) {
    const { id } = await params;
    return (
        <div className="mx-auto max-w-3xl">
            <BackButton />

            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                    Edit Profile
                </h1>

                <p className="mt-2 text-sm text-zinc-500">
                    Update the information in your profile.
                </p>
            </div>
            <Suspense fallback={<FallbackUI text="profile" />}>

                {fetchProfile(id).then(profile => {
                    return <ProfileForm initialData={profile} />
                }
                )}
            </Suspense>
        </div>
    );
}
