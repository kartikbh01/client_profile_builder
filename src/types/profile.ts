
export interface Profile {
    id: string;
    template: string;
    name: string;
    role: string;
    place: string;
    industry_knowledge: string[]; // bullet points list
    languages: string[];
    current_role_responsibilities: string;
    experience_summary: string[]; // bullet points list
    technology_skills: string[];
    summary: string; // paragraph
    created_at: string;
    updated_at: string;
}


export type ProfileCardData = Pick<
    Profile,
    | "id"
    | "name"
    | "role"
    | "place"
    | "industry_knowledge"
    | "updated_at"
>;