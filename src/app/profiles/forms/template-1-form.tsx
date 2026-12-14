"use client";

import { Controller } from "react-hook-form";
import type {
    Control,
    FieldErrors,
    UseFormRegister,
} from "react-hook-form";
import type { z } from "zod";

import { DynamicListField } from "@/app/profiles/forms/dynamic-list-field";
import { FormField } from "@/app/profiles/forms/form-field";
import { template1ProfileApiSchema } from "@/lib/validations/profile-api";

type Template1FormValues = z.infer<typeof template1ProfileApiSchema>;

interface Template1FormProps {
    register: UseFormRegister<Template1FormValues>;
    control: Control<Template1FormValues>;
    errors: FieldErrors<Template1FormValues>;
}

const textareaClasses =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

export function Template1Form({
    register,
    control,
    errors,
}: Template1FormProps) {
    const getItemErrors = (
        fieldName:
            | "industry_knowledge"
            | "languages"
            | "experience_summary"
            | "technology_skills",
    ) => {
        const fieldErrors = errors.template_data?.[fieldName];

        if (!Array.isArray(fieldErrors)) {
            return [];
        }

        return fieldErrors.map((item) =>
            item && typeof item === "object" && "message" in item
                ? String(item.message ?? "")
                : undefined,
        );
    };
    return (
        <section className="space-y-6">
            <div>
                <h2 className="text-base font-semibold text-zinc-900">
                    Template 1 Details
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                    Add the professional information that will appear in Template 1.
                </p>
            </div>

            <div className="space-y-5">
                <FormField
                    label="Professional Summary"
                    htmlFor="template_data.summary"
                    error={errors.template_data?.summary?.message}
                >
                    <textarea
                        id="template_data.summary"
                        rows={5}
                        {...register("template_data.summary")}
                        placeholder="Write a brief professional summary..."
                        className={textareaClasses}
                    />
                </FormField>

                <FormField
                    label="Current Role Responsibilities"
                    htmlFor="template_data.current_role_responsibilities"
                    error={
                        errors.template_data?.current_role_responsibilities?.message
                    }
                >
                    <textarea
                        id="template_data.current_role_responsibilities"
                        rows={5}
                        {...register("template_data.current_role_responsibilities")}
                        placeholder="Describe the responsibilities in the current role..."
                        className={textareaClasses}
                    />
                </FormField>

                <Controller
                    control={control}
                    name="template_data.industry_knowledge"
                    render={({ field, fieldState }) => (
                        <DynamicListField
                            label="Industry Knowledge"
                            description="Add the industries or domain areas the professional has experience in."
                            placeholder="e.g. Healthcare, FinTech"
                            value={field.value}
                            onChange={field.onChange}
                            maxItems={15}
                            error={fieldState.error?.message}
                            itemErrors={getItemErrors("industry_knowledge")}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="template_data.languages"
                    render={({ field, fieldState }) => (
                        <DynamicListField
                            label="Languages"
                            description="Add the languages the professional can communicate in."
                            placeholder="e.g. English"
                            value={field.value}
                            onChange={field.onChange}
                            maxItems={10}
                            error={fieldState.error?.message}
                            itemErrors={getItemErrors("languages")}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="template_data.experience_summary"
                    render={({ field, fieldState }) => (
                        <DynamicListField
                            label="Experience Summary"
                            description="Add concise points summarizing the professional's experience."
                            placeholder="Enter an experience summary point"
                            value={field.value}
                            onChange={field.onChange}
                            maxItems={15}
                            error={fieldState.error?.message}
                            itemErrors={getItemErrors("experience_summary")}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="template_data.technology_skills"
                    render={({ field, fieldState }) => (
                        <DynamicListField
                            label="Technology Skills"
                            description="Add the technologies, tools, and frameworks the professional knows."
                            placeholder="e.g. React, TypeScript"
                            value={field.value}
                            onChange={field.onChange}
                            maxItems={20}
                            error={fieldState.error?.message}
                            itemErrors={getItemErrors("experience_summary")}
                        />
                    )}
                />
            </div>

        </section>
    );
}

