
import { profileCreateSchema } from "@/lib/validations/profile-api";
import { supabaseFetch } from "@/lib/supabase/rest";
import type { Profile } from "@/types/profile";
import { revalidateTag } from "next/cache";

import type { ProfileCardData } from "@/types/profile";

export async function GET() {
    try {
        const profiles = await supabaseFetch<ProfileCardData[]>(
            "profiles?select=id,name,role,place,industry_knowledge,updated_at&order=created_at.desc",
            {
                method: "GET",
            }
        );

        return Response.json(
            {
                message: "Profiles retrieved successfully.",
                data: profiles,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get profiles error:", error);

        return Response.json(
            { error: "Something went wrong while retrieving profiles." },
            { status: 500 }
        );
    }
}


export async function POST(request: Request) {
    // 1. Parse the incoming JSON request.
    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return Response.json(
            { error: "Invalid JSON request body." },
            { status: 400 }
        );
    }

    // 2. Validate the request using Zod.
    const validation = profileCreateSchema.safeParse(body);

    if (!validation.success) {
        return Response.json(
            {
                error: "Validation failed.",
                details: validation.error.flatten(),
            },
            { status: 400 }
        );
    }

    // 3. Insert the validated profile into Supabase.
    try {
        const profiles = await supabaseFetch<Profile[]>(
            "profiles?select=*",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Prefer: "return=representation",
                },
                body: JSON.stringify(validation.data),
            }
        );
        // revalidate cached profiles data
        // revalidate "profiles" data when a new profiel is created
        revalidateTag("profiles", { expire: 0 });

        const createdProfile = profiles[0];

        if (!createdProfile) {
            return Response.json(
                { error: "Profile could not be created." },
                { status: 500 }
            );
        }

        // 4. Return the newly created profile.
        return Response.json(
            {
                message: "Profile created successfully.",
                data: createdProfile,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Create profile error:", error);

        return Response.json(
            { error: "Something went wrong while creating the profile." },
            { status: 500 }
        );
    }
}
