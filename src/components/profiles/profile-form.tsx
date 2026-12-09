// this component used for both profiles/[id]/edit and profiles/new
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import {
    profileFormSchema,
    type ProfileFormValues,
} from "@/lib/validations/profile";

import { FormField } from "@/components/ui/form-field";
import { DynamicListField } from "@/components/ui/dynamic-list-field";
import { Suspense } from "react";
import { Profile } from "@/types/profile";

const inputClasses =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

const textareaClasses =
    "w-full resize-y rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

interface ProfileFormProps {
    initialData?: Profile;
}

export function ProfileForm({
    initialData
}: ProfileFormProps) {
    const router = useRouter();
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isValid },
    } = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: getDefaultValues(initialData),
        mode: "onChange",
    });

    const pathname = usePathname();
    // reset the form whenever navigated to /new
    useEffect(() => {
        if (!initialData && pathname === "/profiles/new") {
            reset(getDefaultValues());
            setSubmitError(null);
        }
    }, [pathname, reset]);

    const onSubmit = async (values: ProfileFormValues) => {
        setSubmitError(null);
        // Convert dynamic list objects into plain string arrays.

        const payload = {
            ...values,
            industry_knowledge: values.industry_knowledge.map(
                (item) => item.value.trim()
            ),
            languages: values.languages.map(
                (item) => item.value.trim()
            ),
            experience_summary: values.experience_summary.map(
                (item) => item.value.trim()
            ),
            technology_skills: values.technology_skills.map(
                (item) => item.value.trim()
            ),
        };

        try {
            const response = await fetch(
                initialData
                    ? `/api/profiles/${initialData.id}`
                    : "/api/profiles",
                {
                    method: initialData ? "PATCH" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                }
            );

            const result: {
                message?: string;
                data?: Profile;
                error?: string;
            } = await response.json();

            if (!response.ok) {
                setSubmitError(
                    result.error ?? "Unable to save your profile. Please try again."
                );
                return;
            }

            if (!result.data?.id) {
                setSubmitError("Profile was saved, but its ID was not returned.");
                return;
            }

            reset()

            // Navigate to the newly created profile.
            router.push(`/profiles/${result.data.id}`);
            router.refresh();
        } catch (error) {
            console.error("Profile submission error:", error);

            setSubmitError(
                "Something went wrong. Please check your connection and try again."
            );
        }
    };


    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-8">


            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-10"
            >
                {/* Template selection */}
                <section className="space-y-5">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Template
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Choose the profile layout.
                        </p>
                    </div>

                    <FormField
                        label="Profile template"
                        htmlFor="template"
                        error={errors.template?.message}
                    >
                        <select
                            id="template"
                            {...register("template")}
                            className={inputClasses}
                        >
                            <option value="default">
                                Default
                            </option>
                        </select>
                    </FormField>
                </section>

                {/* Basic information */}
                <section className="space-y-5">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Basic Information
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Enter the basic details of the professional.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField
                            label="Name"
                            htmlFor="name"
                            error={errors.name?.message}
                        >
                            <input
                                id="name"
                                {...register("name")}
                                placeholder="Enter full name"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Role"
                            htmlFor="role"
                            error={errors.role?.message}
                        >
                            <input
                                id="role"
                                {...register("role")}
                                placeholder="e.g. Senior React Developer"
                                className={inputClasses}
                            />
                        </FormField>

                        <div className="sm:col-span-2">
                            <FormField
                                label="Place"
                                htmlFor="place"
                                error={errors.place?.message}
                            >
                                <input
                                    id="place"
                                    {...register("place")}
                                    placeholder="e.g. Bengaluru, India"
                                    className={inputClasses}
                                />
                            </FormField>
                        </div>
                    </div>
                </section>

                {/* Professional information */}
                <section className="space-y-7">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Professional Information
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add areas of expertise, languages and current responsibilities.
                        </p>
                    </div>
                    <Suspense>
                        <DynamicListField
                            control={control}
                            register={register}
                            errors={errors}
                            name="industry_knowledge"
                            label="Industry Knowledge"
                            description="Add industries, domains or areas of expertise."
                            placeholder="e.g. Banking and Financial Services"
                            maxItems={15}
                        />

                        <DynamicListField
                            control={control}
                            register={register}
                            errors={errors}
                            name="languages"
                            label="Languages"
                            description="Add the languages the professional knows."
                            placeholder="e.g. English"
                            maxItems={10}
                        />
                    </Suspense>

                    <FormField
                        label="Current Role and Responsibilities"
                        htmlFor="current_role_responsibilities"
                        error={errors.current_role_responsibilities?.message}
                        description="Describe the current role and key responsibilities."
                    >
                        <textarea
                            id="current_role_responsibilities"
                            {...register("current_role_responsibilities")}
                            rows={5}
                            placeholder="Describe the current role and responsibilities..."
                            className={textareaClasses}
                        />
                    </FormField>
                </section>

                {/* Experience */}
                <section className="space-y-5">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Summary of Experience
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add key professional experience as individual bullet points.
                        </p>
                    </div>
                    <Suspense>
                        <DynamicListField
                            control={control}
                            register={register}
                            errors={errors}
                            name="experience_summary"
                            label="Experience Points"
                            description="Each entry will appear as a bullet point in the profile."
                            placeholder="Describe an experience or achievement..."
                            maxItems={15}
                        />
                    </Suspense>
                </section>

                {/* Technology skills */}
                <section className="space-y-5">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Technology Skills
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add programming languages, frameworks and tools.
                        </p>
                    </div>
                    <Suspense>
                        <DynamicListField
                            control={control}
                            register={register}
                            errors={errors}
                            name="technology_skills"
                            label="Technology Skills"
                            description="Add the technologies the professional has experience with."
                            placeholder="e.g. React.js"
                            maxItems={20}
                        />
                    </Suspense>
                </section>

                {/* Summary */}
                <section className="space-y-5">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">
                            Professional Summary
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Provide an overall summary of professional experience.
                        </p>
                    </div>

                    <FormField
                        label="Summary"
                        htmlFor="summary"
                        error={errors.summary?.message}
                        description="Write a concise overview of the professional's background and expertise."
                    >
                        <textarea
                            id="summary"
                            {...register("summary")}
                            rows={6}
                            placeholder="Write a professional summary..."
                            className={textareaClasses}
                        />
                    </FormField>
                </section>

                {/* Form actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
                    >
                        Cancel
                    </button>
                    {submitError && (
                        <p
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {submitError}
                        </p>
                    )}
                    <button
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSubmitting
                            ? initialData
                                ? "Updating profile..."
                                : "Saving profile..."
                            : initialData
                                ? "Update Profile"
                                : "Save Profile"}
                    </button>
                </div>
            </form>
        </div>
    );
}

function getDefaultValues(
    profile?: Profile
): ProfileFormValues {
    return {
        template: "default",
        name: profile?.name ?? "",
        role: profile?.role ?? "",
        place: profile?.place ?? "",

        industry_knowledge: profile?.industry_knowledge.map(
            (value) => ({ value })
        ) ?? [{ value: "" }],

        languages: profile?.languages.map(
            (value) => ({ value })
        ) ?? [{ value: "" }],

        current_role_responsibilities:
            profile?.current_role_responsibilities ?? "",

        experience_summary: profile?.experience_summary.map(
            (value) => ({ value })
        ) ?? [{ value: "" }],

        technology_skills: profile?.technology_skills.map(
            (value) => ({ value })
        ) ?? [{ value: "" }],

        summary: profile?.summary ?? "",
    };
}

