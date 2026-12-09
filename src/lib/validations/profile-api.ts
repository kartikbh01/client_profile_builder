// API validation

import { z } from "zod";

import { template1DataSchema } from "./templates/template-1";
import { template2DataSchema } from "./templates/template-2";

const nameSchema = z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .regex(
        /^[\p{L}\p{M}]+(?:[ '\u2019][\p{L}\p{M}]+)*$/u,
        "Enter a valid name"
    );

const roleSchema = z
    .string()
    .trim()
    .min(2, "Role must contain at least 2 characters")
    .max(100, "Role must not exceed 100 characters");

const placeSchema = z
    .string()
    .trim()
    .min(2, "Place must contain at least 2 characters")
    .max(150, "Place must not exceed 150 characters")
    .regex(
        /^[\p{L}\p{M}\p{N}\s,.'’\-/#()]+$/u,
        "Enter a valid place"
    )
    .refine(
        (value) => /[\p{L}\p{M}]/u.test(value),
        "Place must contain at least one letter"
    );

const commonProfileFields = {
    name: nameSchema,
    role: roleSchema,
    place: placeSchema,
};

export const template1ProfileApiSchema = z.object({
    ...commonProfileFields,
    template: z.literal("template-1"),
    template_data: template1DataSchema,
});

export const template2ProfileApiSchema = z.object({
    ...commonProfileFields,
    template: z.literal("template-2"),
    template_data: template2DataSchema,
});

export const profileApiSchema = z.discriminatedUnion("template", [
    template1ProfileApiSchema,
    template2ProfileApiSchema,
]);

// Backward-compatible alias for existing API code.
// We can migrate callers to profileApiSchema as we update the routes.
export const profileCreateSchema = profileApiSchema;

export type ProfileApiInput = z.infer<typeof profileApiSchema>;
