// this is a re-usable component for the routes "/profiles/new" and "/profiles/[id]/edit"
// based on user selected template, it conditionally renders the corresponding form fields.

"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import {
    template1ProfileApiSchema,
    template2ProfileApiSchema,
} from "@/lib/validations/profile-api";

import type { Profile } from "@/types/profile";
import type { ProfileTemplateId } from "@/types/profile";

import { CommonProfileFields } from "@/app/profiles/forms/common-profile-fields";
import { Template1Form } from "@/app/profiles/forms/template-1-form";
import { Template2Form } from "@/app/profiles/forms/template-2-form";
import { FormField } from "@/app/profiles/forms/form-field";

type Template1FormValues = z.infer<typeof template1ProfileApiSchema>;
type Template2FormValues = z.infer<typeof template2ProfileApiSchema>;

interface ProfileFormProps {
    initialData?: Profile;
}

const inputClasses =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

// 1. in "profiles/new" this function returns empty template-1 form fields.
// 2. in "profiles/[id]/edit" this function gets "profile" data of the selected profile
function getTemplate1Defaults(
    profile?: Extract<Profile, { template: "template-1" }>,
): Template1FormValues {
    return {
        template: "template-1",
        name: profile?.name ?? "",
        role: profile?.role ?? "",
        place: profile?.place ?? "",
        template_data: {
            industry_knowledge: profile?.template_data.industry_knowledge ?? [],
            languages: profile?.template_data.languages ?? [],
            current_role_responsibilities:
                profile?.template_data.current_role_responsibilities ?? "",
            experience_summary: profile?.template_data.experience_summary ?? [],
            technology_skills: profile?.template_data.technology_skills ?? [],
            summary: profile?.template_data.summary ?? "",
        },
    };
}

// 1. in "profiles/new" this function returns empty template-2 form fields.
// 2. in "profiles/[id]/edit" this function gets "profile" data of the selected profile
function getTemplate2Defaults(
    profile?: Extract<Profile, { template: "template-2" }>,
): Template2FormValues {
    return {
        template: "template-2",
        name: profile?.name ?? "",
        role: profile?.role ?? "",
        place: profile?.place ?? "",
        template_data: {
            total_experience: profile?.template_data.total_experience ?? 0,
            email: profile?.template_data.email ?? "",
            education: profile?.template_data.education ?? [
                { degree: "", institute: "" },
            ],
            languages: profile?.template_data.languages ?? [],
            skill_summary: profile?.template_data.skill_summary ?? [],
            professional_subtitle:
                profile?.template_data.professional_subtitle ?? "",
            professional_summary:
                profile?.template_data.professional_summary ?? "",
            recent_experience: profile?.template_data.recent_experience ?? [
                { company: "", role: "", description: [""] },
            ],
            current_project_experience:
                profile?.template_data.current_project_experience ?? [
                    {
                        company: "",
                        project_title: "",
                        date_range: "",
                        responsibilities: [""],
                    },
                ],
            previous_work_experience:
                profile?.template_data.previous_work_experience ?? [
                    {
                        company: "",
                        project_title: "",
                        role: "",
                        technologies: [""],
                        responsibilities: [""],
                    },
                ],
            core_technical_strengths:
                profile?.template_data.core_technical_strengths ?? [],
        },
    };
}

// "initialData" is optional here, so that it can be used for both "/profiles/new" and "/profiles/[id]/edit"
export function ProfileForm({ initialData }: ProfileFormProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [activeTemplate, setActiveTemplate] = useState<ProfileTemplateId>(
        initialData?.template ?? "template-1",
    ); // default: "template-1"
    const [submitError, setSubmitError] = useState<string | null>(null);


    const template1Form = useForm<Template1FormValues>({
        resolver: zodResolver(template1ProfileApiSchema),
        defaultValues:
            initialData?.template === "template-1"
                ? getTemplate1Defaults(initialData)
                : getTemplate1Defaults(),
        mode: "onBlur", // perform validation checks on all events (onChange, onBlur, etc)
    });

    const template2Form = useForm<Template2FormValues>({
        resolver: zodResolver(template2ProfileApiSchema),
        defaultValues:
            initialData?.template === "template-2"
                ? getTemplate2Defaults(initialData)
                : getTemplate2Defaults(),
        mode: "onBlur", // perform validation checks on all events (onChange, onBlur, etc)
    });

    useEffect(() => {
        // if navigated to "profiles/new" reset the form and there's no initialData
        if (!initialData && pathname === "/profiles/new") {
            template1Form.reset(getTemplate1Defaults());
            template2Form.reset(getTemplate2Defaults());
            setSubmitError(null);
        }
    }, [pathname, initialData, activeTemplate, template1Form, template2Form]);

    const submitProfile = async (
        payload: Template1FormValues | Template2FormValues,
    ) => {
        setSubmitError(null);

        try {
            const response = await fetch(
                initialData ? `/api/profiles/${initialData.id}` : "/api/profiles",
                // if there's initialData, it's in /profiles/[id]/edit, if not it's in /profiles/new
                // based on existence of intialData, PATCH (profiles/[id]/edit) or POST (profiles/new) methods are called (route handlers)
                {
                    method: initialData ? "PATCH" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                },
            );

            const result: {
                message?: string;
                data?: Profile;
                error?: string;
            } = await response.json();

            if (!response.ok) {
                setSubmitError(
                    result.error ?? "Unable to save your profile. Please try again.",
                );
                return;
            }

            if (!result.data?.id) {
                setSubmitError("Profile was saved, but its ID was not returned.");
                return;
            }

            // navigate to profile view page
            router.push(`/profiles/${result.data.id}`);
            // refetch the updated data
            router.refresh();
        } catch (error) {
            console.error("Profile submission error:", error);
            setSubmitError(
                "Something went wrong. Please check your connection and try again.",
            );
        }
    };

    const onTemplate1Submit = template1Form.handleSubmit((values) =>
        submitProfile(values),
    );

    const onTemplate2Submit = template2Form.handleSubmit((values) =>
        submitProfile(values),
    );

    const isEditMode = Boolean(initialData); // if initialData exist, then it's in "profiles/edit"
    const isSubmitting =
        template1Form.formState.isSubmitting ||
        template2Form.formState.isSubmitting;

    const isValid =
        activeTemplate === "template-1"
            ? template1Form.formState.isValid
            : template2Form.formState.isValid;

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-8">
            <form
                onSubmit={
                    activeTemplate === "template-1"
                        ? onTemplate1Submit
                        : onTemplate2Submit
                }
                noValidate
                className="space-y-10"
            >
                {/* Template selector */}
                <section className="space-y-5">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Template
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Choose the profile layout.
                        </p>
                    </div>

                    <FormField label="Profile template" htmlFor="template">
                        <select
                            id="template"
                            value={activeTemplate}
                            disabled={isEditMode} // in editing mode, existing template cannot be changed since they both have completely different structure
                            onChange={(event) => {
                                setActiveTemplate(event.target.value as ProfileTemplateId);
                                setSubmitError(null);
                            }}
                            className={inputClasses}
                        >
                            <option value="template-1">Template 1</option>
                            <option value="template-2">Template 2</option>
                        </select>
                    </FormField>

                    {isEditMode && (
                        <p className="text-xs text-zinc-500">
                            The template cannot be changed after a profile has been created.
                        </p>
                    )}
                </section>

                {activeTemplate === "template-1" ? (
                    <>
                        <CommonProfileFields
                            register={template1Form.register}
                            errors={template1Form.formState.errors}
                        />

                        <Template1Form
                            register={template1Form.register}
                            control={template1Form.control}
                            errors={template1Form.formState.errors}
                        />
                    </>
                ) : (
                    <>
                        <CommonProfileFields
                            register={template2Form.register}
                            errors={template2Form.formState.errors}
                        />

                        <Template2Form
                            register={template2Form.register}
                            control={template2Form.control}
                            errors={template2Form.formState.errors}
                        />
                    </>
                )}

                {/* Form actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-end">
                    {submitError && (
                        <p
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mr-auto"
                        >
                            {submitError}
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSubmitting
                            ? isEditMode
                                ? "Updating profile..."
                                : "Saving profile..."
                            : isEditMode
                                ? "Update Profile"
                                : "Save Profile"}
                    </button>
                </div>
            </form>
        </div>
    );
}