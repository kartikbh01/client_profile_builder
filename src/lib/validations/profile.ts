
import { z } from "zod";

// Reusable validation patterns
const patterns = {
    // Unicode letters and spaces only.
    name: /^[\p{L}\p{M}]+(?:[ '\u2019][\p{L}\p{M}]+)*$/u,

    // At least one alphabetic character.
    containsLetter: /\p{L}/u,

    // Letters, numbers, spaces and common location separators.
    place: /^[\p{L}\p{M}\p{N}\s,.'’\-/#()]+$/u,

    // Letters, spaces and hyphens.
    language: /^[\p{L}\p{M}]+(?:[ -][\p{L}\p{M}]+)*$/u,
};

/**
 * Name validation:
 * - Only letters and spaces/apostrophes.
 * - No numbers or other special characters.
 */
const nameSchema = z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .regex(
        patterns.name,
        "Name can only contain letters, spaces and apostrophes."
    )
    .max(100, "Name cannot exceed 100 characters.")

/**
 * General text validation:
 * - Must contain at least one letter.
 * - Numbers and common special characters are allowed.
 */
const textSchema = (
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
            (value) => patterns.containsLetter.test(value),
            `${label} must contain at least one letter.`
        );

/**
 * Place validation:
 * - Supports locations such as Bengaluru, Sector 21,
 *   New Delhi, and St. John's Road.
 */
const placeSchema = z
    .string()
    .trim()
    .min(2, "Place must contain at least 2 characters.")
    .max(150, "Place cannot exceed 150 characters.")
    .regex(
        patterns.place,
        "Place contains invalid characters."
    )
    .refine(
        (value) => patterns.containsLetter.test(value),
        "Place must contain at least one letter."
    );

/**
 * Language validation.
 */
const languageSchema = z
    .string()
    .trim()
    .min(2, "Language must contain at least 2 characters.")
    .max(50, "Language cannot exceed 50 characters.")
    .regex(
        patterns.language,
        "Language can only contain letters, spaces and hyphens."
    );

/**
 * Reusable dynamic list item validation.
 */
const listItemSchema = z.object({
    value: textSchema(2, 100, "Item"),
});

/**
 * Complete profile form validation.
 */
export const profileFormSchema = z.object({
    template: z.literal("default"),
    name: nameSchema.optional(),
    role: textSchema(2, 150, "Role"),
    place: placeSchema.optional(),
    industry_knowledge: z
        .array(listItemSchema)
        .min(1, "Add at least one industry knowledge item.")
        .max(15, "You can add a maximum of 15 items."),
    languages: z
        .array(
            z.object({
                value: languageSchema,
            })
        )
        .min(1, "Add at least one language.")
        .max(10, "You can add a maximum of 10 languages."),

    current_role_responsibilities: textSchema(
        20,
        2000,
        "Responsibilities"
    ),

    experience_summary: z
        .array(listItemSchema)
        .min(1, "Add at least one experience point.")
        .max(15, "You can add a maximum of 15 experience points."),

    technology_skills: z
        .array(listItemSchema)
        .min(1, "Add at least one technology skill.")
        .max(20, "You can add a maximum of 20 technology skills."),

    summary: textSchema(30, 3000, "Summary"),
});

export type ProfileFormValues = z.infer<
    typeof profileFormSchema
>;
