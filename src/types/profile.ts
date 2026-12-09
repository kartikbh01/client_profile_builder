
export const PROFILE_TEMPLATES = {
    TEMPLATE_1: "template-1",
    TEMPLATE_2: "template-2",
} as const;

export type ProfileTemplateId =
    (typeof PROFILE_TEMPLATES)[keyof typeof PROFILE_TEMPLATES];

export const PROFILE_TEMPLATE_LABELS: Record<
    ProfileTemplateId,
    string
> = {
    "template-1": "Template 1",
    "template-2": "Template 2",
};

// Shared profile fields
export interface ProfileBase {
    id: string;
    name: string;
    role: string;
    place: string;
    created_at: string;
    updated_at: string;
}

// Template 1
export interface Template1Data {
    industry_knowledge: string[];
    languages: string[];
    current_role_responsibilities: string;
    experience_summary: string[];
    technology_skills: string[];
    summary: string;
}

// Template 2
export interface Template2Data {
    total_experience: string;
    email: string;
    education: EducationItem[];
    languages: string[];
    skill_summary: string[];
    professional_subtitle: string;
    professional_summary: string;
    recent_experience: RecentExperienceItem[];
    current_project_experience: CurrentProjectExperience[];
    previous_work_experience: PreviousWorkExperience[];
    core_technical_strengths: string[];
}

// Template 2 supporting interfaces
export interface EducationItem {
    degree: string;
    institute: string;
}

export interface RecentExperienceItem {
    company: string;
    role: string;
    description: string[];
}

export interface CurrentProjectExperience {
    company: string;
    project_title: string;
    date_range?: string;
    responsibilities: string[];
}

export interface PreviousWorkExperience {
    company: string;
    project_title: string;
    role: string;
    technologies: string[];
    responsibilities: string[];
}

// Discriminated profile types
export interface Template1Profile extends ProfileBase {
    template: "template-1";
    template_data: Template1Data;
}

export interface Template2Profile extends ProfileBase {
    template: "template-2";
    template_data: Template2Data;
}

export type Profile = Template1Profile | Template2Profile;

// Data required for profile cards
export type ProfileCardData = Pick<
    ProfileBase,
    "id" | "name" | "role" | "place" | "updated_at"
> & {
    template: ProfileTemplateId;
};
