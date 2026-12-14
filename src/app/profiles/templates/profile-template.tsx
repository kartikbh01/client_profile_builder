
import type { Profile } from "@/types/profile";
import { ProfileTemplate1 } from "./profile-template-1";
import { ProfileTemplate2 } from "./profile-template-2";
import { fetchProfile } from "@/lib/data-fetching-functions/fetchProfile";

interface ProfileDocumentProps {
    id: string;
}

export async function ProfileTemplate({ id }: ProfileDocumentProps) {
    const profile: Profile = await fetchProfile(id);
    switch (profile.template) {
        case "template-1":
            return <ProfileTemplate1 profile={profile} />;

        case "template-2":
            return <ProfileTemplate2 profile={profile} />;

        default:
            return null;
    }
}
