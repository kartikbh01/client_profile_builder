
import { notFound } from "next/navigation";
import type { Profile } from "@/types/profile";
import { supabaseFetch } from "@/lib/supabase/rest";

export async function fetchProfile(id: string): Promise<Profile> {
    const profiles = await supabaseFetch<Profile[]>(
        `profiles?id=eq.${encodeURIComponent(id)}&select=*`,
        { method: "GET" }
    );

    const profile = profiles?.[0];

    if (!profile) {
        notFound();
    }

    return profile;
}
