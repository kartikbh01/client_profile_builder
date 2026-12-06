
import { z } from "zod";
import { supabaseFetch } from "@/lib/supabase/rest";
import type { Profile } from "@/types/profile";

interface RouteContext {
    params: Promise<{ id: string }>;
}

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
