
import { z } from "zod";

const textItemSchema = z
    .string()
    .trim()
    .min(2, "Must contain at least 2 characters")
    .max(500, "Must not exceed 500 characters");

const companySchema = z
    .string()
    .trim()
    .min(2, "Company name must contain at least 2 characters")
    .max(150, "Company name must not exceed 150 characters");

const roleSchema = z
    .string()
    .trim()
    .min(2, "Role must contain at least 2 characters")
    .max(150, "Role must not exceed 150 characters");

const educationItemSchema = z.object({
    degree: z
        .string()
        .trim()
        .min(2, "Degree must contain at least 2 characters")
        .max(150, "Degree must not exceed 150 characters"),

    institute: z
        .string()
        .trim()
        .min(2, "Institute must contain at least 2 characters")
        .max(200, "Institute must not exceed 200 characters"),
});

const recentExperienceItemSchema = z.object({
    company: companySchema,
    role: roleSchema,

    description: z
        .array(textItemSchema)
        .min(1, "Add at least one description")
        .max(15, "You can add up to 15 descriptions"),
});

const currentProjectExperienceSchema = z.object({
    company: companySchema,

    project_title: z
        .string()
        .trim()
        .min(2, "Project title must contain at least 2 characters")
        .max(200, "Project title must not exceed 200 characters"),

    date_range: z
        .string()
        .trim()
        .max(100, "Date range must not exceed 100 characters")
        .optional(),

    responsibilities: z
        .array(textItemSchema)
        .min(1, "Add at least one responsibility")
        .max(20, "You can add up to 20 responsibilities"),
});

const previousWorkExperienceSchema = z.object({
    company: companySchema,

    project_title: z
        .string()
        .trim()
        .min(2, "Project title must contain at least 2 characters")
        .max(200, "Project title must not exceed 200 characters"),

    role: roleSchema,

    technologies: z
        .array(textItemSchema)
        .min(1, "Add at least one technology")
        .max(30, "You can add up to 30 technologies"),

    responsibilities: z
        .array(textItemSchema)
        .min(1, "Add at least one responsibility")
        .max(20, "You can add up to 20 responsibilities"),
});

export const template2DataSchema = z.object({
    total_experience: z
        .number({ error: "Total experience is required" })
        .min(0, "Total experience cannot be negative")
        .max(60, "Total experience cannot exceed 60 years"),

    email: z
        .string()
        .trim()
        .email("Enter a valid email address")
        .max(254, "Email must not exceed 254 characters"),

    education: z
        .array(educationItemSchema)
        .min(1, "Add at least one education qualification")
        .max(10, "You can add up to 10 qualifications"),

    languages: z
        .array(textItemSchema)
        .min(1, "Add at least one language")
        .max(10, "You can add up to 10 languages"),

    skill_summary: z
        .array(textItemSchema)
        .min(1, "Add at least one skill")
        .max(30, "You can add up to 30 skills"),

    professional_subtitle: z
        .string()
        .trim()
        .min(2, "Professional subtitle is required")
        .max(250, "Subtitle must not exceed 250 characters"),

    professional_summary: z
        .string()
        .trim()
        .min(30, "Professional summary must contain at least 30 characters")
        .max(3000, "Professional summary must not exceed 3000 characters"),

    recent_experience: z
        .array(recentExperienceItemSchema)
        .min(1, "Add at least one recent experience")
        .max(15, "You can add up to 15 recent experiences"),

    current_project_experience: z
        .array(currentProjectExperienceSchema)
        .min(1, "Add at least one current project")
        .max(15, "You can add up to 15 current projects"),

    previous_work_experience: z
        .array(previousWorkExperienceSchema)
        .min(1, "Add at least one previous work experience")
        .max(20, "You can add up to 20 previous work experiences"),

    core_technical_strengths: z
        .array(textItemSchema)
        .min(1, "Add at least one technical strength")
        .max(30, "You can add up to 30 technical strengths"),
});

export type Template2FormData = z.infer<
    typeof template2DataSchema
>;
