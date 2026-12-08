
import React from "react";
import { renderToBuffer, type DocumentProps } from "@react-pdf/renderer";
import { z } from "zod";

import ProfilePdfDocument from "@/components/profiles/profile-pdf-document";
import { supabaseFetch } from "@/lib/supabase/rest";
import type { Profile } from "@/types/profile";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
    try {
        const { id } = await params;

        const idResult = z.string().uuid().safeParse(id);

        if (!idResult.success) {
            return Response.json(
                { message: "Invalid profile ID." },
                { status: 400 }
            );
        }

        const profiles = await supabaseFetch<Profile[]>(
            `profiles?id=eq.${id}&select=*`
        );

        const profile = profiles[0];

        if (!profile) {
            return Response.json(
                { message: "Profile not found." },
                { status: 404 }
            );
        }

        // ProfilePdfDocument renders a Document as its root element.
        const pdfElement = React.createElement(ProfilePdfDocument, {
            profile,
        }) as unknown as React.ReactElement<DocumentProps>;

        const pdfBuffer = await renderToBuffer(pdfElement);

        const safeName =
            profile.name
                .normalize("NFKD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-zA-Z0-9]+/g, "-")
                .replace(/^-|-$/g, "") || "profile";

        const filename = `${safeName}-profile.pdf`;

        return new Response(new Uint8Array(pdfBuffer), {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": `attachment; filename="${filename}"`,
                "Cache-Control": "no-store",
            },
        });
    } catch (error) {
        console.error("PDF generation failed:", error);

        return Response.json(
            { message: "Unable to generate profile PDF." },
            { status: 500 }
        );
    }
}
