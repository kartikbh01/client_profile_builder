
import type { ProfileCardData } from "@/types/profile";
import { supabaseFetch } from "@/lib/supabase/rest";
import { cacheLife, cacheTag } from "next/cache";

export async function fetchProfiles(): Promise<ProfileCardData[]> {
    "use cache";

    cacheLife("minutes");
    cacheTag("profiles");

    const profiles = await supabaseFetch<ProfileCardData[]>(
        "profiles?select=id,name,role,place,template,updated_at&order=created_at.desc",
        { method: "GET" }
    );

    return profiles ?? [];
}
