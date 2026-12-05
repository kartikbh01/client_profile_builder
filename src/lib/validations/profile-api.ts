
import { z } from "zod";

// Reusable validation for individual items in string arrays.
const listItemSchema = z
    .string()
    .trim()
    .min(2, "Each item must contain at least 2 characters.")
    .max(100, "Each item cannot exceed 100 characters.")
    .refine(
        (value) => /\p{L}/u.test(value),
        "Each item must contain at least one letter."
    );

// Reusable validation for paragraph fields.
const paragraphSchema = (
    min: number,
    max: number,
    label: string
) =>
    z
        .string()
        .trim()
        .min(min, `${label} must contain at least ${min} characters.`)
        .max(max, `${label} cannot exceed ${max} characters.`)
        .refine(
            (value) => /\p{L}/u.test(value),
            `${label} must contain at least one letter.`
        );

const nameSchema = z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters.")
    .regex(
        /^[\p{L}\p{M}]+(?:[ '\u2019][\p{L}\p{M}]+)*$/u,
        "Name can only contain letters, spaces and apostrophes."
    );

const placeSchema = z
    .string()
    .trim()
    .min(2, "Place must contain at least 2 characters.")
    .max(150, "Place cannot exceed 150 characters.")
    .regex(
        /^[\p{L}\p{M}\p{N}\s,.'’\-/#()]+$/u,
        "Place contains invalid characters."
    )
    .refine(
        (value) => /\p{L}/u.test(value),
        "Place must contain at least one letter."
    );

const languageSchema = z
    .string()
    .trim()
    .min(2, "Language must contain at least 2 characters.")
    .max(50, "Language cannot exceed 50 characters.")
    .regex(
        /^[\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+)*$/u,
        "Language can only contain letters, spaces and hyphens."
    );

export const profileCreateSchema = z.object({
    template: z.literal("default"),

    name: nameSchema,

    role: paragraphSchema(2, 150, "Role"),

    place: placeSchema,

    industry_knowledge: z
        .array(listItemSchema)
        .min(1, "Add at least one industry knowledge item.")
        .max(15, "You can add up to 15 industry knowledge items."),

    languages: z
        .array(languageSchema)
        .min(1, "Add at least one language.")
        .max(10, "You can add up to 10 languages."),

    current_role_responsibilities: paragraphSchema(
        20,
        2000,
        "Responsibilities"
    ),

    experience_summary: z
        .array(listItemSchema)
        .min(1, "Add at least one experience summary item.")
        .max(15, "You can add up to 15 experience summary items."),

    technology_skills: z
        .array(listItemSchema)
        .min(1, "Add at least one technology skill.")
        .max(20, "You can add up to 20 technology skills."),

    summary: paragraphSchema(30, 3000, "Summary"),
});

export type ProfileCreateInput = z.infer<typeof profileCreateSchema>;
