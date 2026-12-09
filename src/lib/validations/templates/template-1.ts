import { z } from "zod";

const listItemSchema = z
    .string()
    .trim()
    .min(2, "Must contain at least 2 characters")
    .max(500, "Must not exceed 500 characters");

export const template1DataSchema = z.object({
    industry_knowledge: z
        .array(listItemSchema)
        .min(1, "Add at least one industry knowledge item")
        .max(15, "You can add up to 15 items"),

    languages: z
        .array(
            z
                .string()
                .trim()
                .min(2, "Language must contain at least 2 characters")
                .max(50, "Language must not exceed 50 characters")
                .regex(
                    /^[\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+)*$/u,
                    "Enter a valid language name"
                )
        )
        .min(1, "Add at least one language")
        .max(10, "You can add up to 10 languages"),

    current_role_responsibilities: z
        .string()
        .trim()
        .min(20, "Responsibilities must contain at least 20 characters")
        .max(2000, "Responsibilities must not exceed 2000 characters"),

    experience_summary: z
        .array(listItemSchema)
        .min(1, "Add at least one experience summary item")
        .max(15, "You can add up to 15 items"),

    technology_skills: z
        .array(listItemSchema)
        .min(1, "Add at least one technology skill")
        .max(20, "You can add up to 20 skills"),

    summary: z
        .string()
        .trim()
        .min(30, "Summary must contain at least 30 characters")
        .max(3000, "Summary must not exceed 3000 characters"),
});

export type Template1FormData = z.infer<
    typeof template1DataSchema
>;
