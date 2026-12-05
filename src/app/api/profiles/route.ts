
import { profileCreateSchema } from "@/lib/validations/profile-api";
import { supabaseFetch } from "@/lib/supabase/rest";
import type { Profile } from "@/types/profile";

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
