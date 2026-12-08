
import { z } from "zod";
import { supabaseFetch } from "@/lib/supabase/rest";
import type { Profile } from "@/types/profile";
import { profileCreateSchema } from "@/lib/validations/profile-api";
import { revalidateTag } from "next/cache";

interface RouteContext {
    params: Promise<{ id: string }>;
}

// GET profile by id
export async function GET(
    _request: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;

        // Validate the profile ID.
        const idValidation = z.string().uuid().safeParse(id);

        if (!idValidation.success) {
            return Response.json(
                { error: "Invalid profile ID." },
                { status: 400 }
            );
        }

        // Retrieve the profile from Supabase.
        const profiles = await supabaseFetch<Profile[]>(
            `profiles?id=eq.${encodeURIComponent(id)}&select=*`,
            { method: "GET" }
        );

        if (profiles.length === 0) {
            return Response.json(
                { error: "Profile not found." },
                { status: 404 }
            );
        }

        return Response.json(
            {
                message: "Profile retrieved successfully.",
                data: profiles[0],
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get profile error:", error);

        return Response.json(
            { error: "Something went wrong while retrieving the profile." },
            { status: 500 }
        );
    }
}

// PATCH (update) profile by id
export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;

        // Validate profile ID.
        const idValidation = z.string().uuid().safeParse(id);

        if (!idValidation.success) {
            return Response.json(
                { error: "Invalid profile ID." },
                { status: 400 }
            );
        }

        // Parse request body.
        let body: unknown;

        try {
            body = await request.json();
        } catch {
            return Response.json(
                { error: "Invalid JSON request body." },
                { status: 400 }
            );
        }

        // Validate profile data.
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

        // Update profile in Supabase.
        const profiles = await supabaseFetch<Profile[]>(
            `profiles?id=eq.${encodeURIComponent(id)}&select=*`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Prefer: "return=representation",
                },
                body: JSON.stringify(validation.data),
            }
        );

        if (profiles.length === 0) {
            return Response.json(
                { error: "Profile not found." },
                { status: 404 }
            );
        }
        // revalidate cached profiles data 
        // revalidate "profiles" data when a new profiel is updated
        revalidateTag("profiles", { expire: 0 });
        return Response.json(
            {
                message: "Profile updated successfully.",
                data: profiles[0],
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Update profile error:", error);

        return Response.json(
            { error: "Something went wrong while updating the profile." },
            { status: 500 }
        );
    }
}

// DELETE profile by id
export async function DELETE(
    _request: Request,
    { params }: RouteContext
) {
    try {
        const { id } = await params;

        // Validate profile ID.
        const idValidation = z.string().uuid().safeParse(id);

        if (!idValidation.success) {
            return Response.json(
                { error: "Invalid profile ID." },
                { status: 400 }
            );
        }

        // Delete profile from Supabase.
        const deletedProfiles = await supabaseFetch<{ id: string }[]>(
            `profiles?id=eq.${encodeURIComponent(id)}&select=id`,
            {
                method: "DELETE",
                headers: {
                    Prefer: "return=representation",
                },
            }
        );

        if (deletedProfiles.length === 0) {
            return Response.json(
                { error: "Profile not found." },
                { status: 404 }
            );
        }
        // revalidate cached profiles data in the home page to reflect the changes.
        // revalidate "profiles" data when a new profile is deleted
        revalidateTag("profiles", { expire: 0 });
        return Response.json(
            { message: "Profile deleted successfully." },
            { status: 200 }
        );
    } catch (error) {
        console.error("Delete profile error:", error);

        return Response.json(
            { error: "Something went wrong while deleting the profile." },
            { status: 500 }
        );
    }
}

