
import type { Profile } from "@/types/profile";

import ProfilePdfTemplate1 from "./profile-pdf-template-1";
import ProfilePdfTemplate2 from "./profile-pdf-template-2";

interface ProfilePdfDocumentProps {
    profile: Profile;
}

export default function ProfilePdfDocument({
    profile,
}: ProfilePdfDocumentProps) {
    switch (profile.template) {
        case "template-1":
            return <ProfilePdfTemplate1 profile={profile} />;

        case "template-2":
            return <ProfilePdfTemplate2 profile={profile} />;

        default:
            return null;
    }
}
