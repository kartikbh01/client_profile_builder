"use client";

import {
    Controller,
    useFieldArray,
} from "react-hook-form";
import type {
    Control,
    FieldErrors,
    FieldPath,
    UseFormRegister,
} from "react-hook-form";
import type { z } from "zod";

import { DynamicListField } from "@/app/profiles/forms/dynamic-list-field";
import { FormField } from "@/app/profiles/forms/form-field";
import { template2ProfileApiSchema } from "@/lib/validations/profile-api";

type Template2FormValues = z.infer<typeof template2ProfileApiSchema>;

interface Template2FormProps {
    register: UseFormRegister<Template2FormValues>;
    control: Control<Template2FormValues>;
    errors: FieldErrors<Template2FormValues>;
}

/**
 * Reusable controlled field for string arrays nested inside Template 2 data.
 */
interface StringArrayControllerProps {
    control: Control<Template2FormValues>;
    name: FieldPath<Template2FormValues>;
    label: string;
    description: string;
    placeholder: string;
    maxItems: number;
}

function StringArrayController({
    control,
    name,
    label,
    description,
    placeholder,
    maxItems,
}: StringArrayControllerProps) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <DynamicListField
                    label={label}
                    description={description}
                    placeholder={placeholder}
                    value={(field.value as string[]) ?? []}
                    onChange={field.onChange}
                    maxItems={maxItems}
                    error={fieldState.error?.message}
                />
            )}
        />
    );
}

const inputClasses =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

const textareaClasses =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

export function Template2Form({
    register,
    control,
    errors,
}: Template2FormProps) {
    const education = useFieldArray({
        control,
        name: "template_data.education",
    });

    const recentExperience = useFieldArray({
        control,
        name: "template_data.recent_experience",
    });

    const currentProjects = useFieldArray({
        control,
        name: "template_data.current_project_experience",
    });

    const previousExperience = useFieldArray({
        control,
        name: "template_data.previous_work_experience",
    });

    return (
        <section className="space-y-8">
            <div>
                <h2 className="text-base font-semibold text-zinc-900">
                    Template 2 Details
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                    Add the professional profile, skills, education, and work experience
                    that will appear in Template 2.
                </p>
            </div>

            {/* Professional Profile */}
            <section className="space-y-5">
                <div>
                    <h3 className="text-sm font-semibold text-zinc-900">
                        Professional Profile
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">
                        Provide the professional's experience level and profile summary.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                        label="Total Experience (Years)"
                        htmlFor="template_data.total_experience"
                        error={errors.template_data?.total_experience?.message}
                    >
                        <input
                            id="template_data.total_experience"
                            type="number"
                            min="0"
                            max="60"
                            step="0.5"
                            {...register("template_data.total_experience", {
                                valueAsNumber: true,
                            })}
                            placeholder="e.g. 3"
                            className={inputClasses}
                        />
                    </FormField>

                    <FormField
                        label="Email"
                        htmlFor="template_data.email"
                        error={errors.template_data?.email?.message}
                    >
                        <input
                            id="template_data.email"
                            type="email"
                            {...register("template_data.email")}
                            placeholder="e.g. name@example.com"
                            className={inputClasses}
                        />
                    </FormField>
                </div>

                <FormField
                    label="Professional Subtitle"
                    htmlFor="template_data.professional_subtitle"
                    error={errors.template_data?.professional_subtitle?.message}
                    description="A short professional headline displayed below the main role."
                >
                    <input
                        id="template_data.professional_subtitle"
                        {...register("template_data.professional_subtitle")}
                        placeholder="e.g. Full Stack Developer | Cloud Solutions"
                        className={inputClasses}
                    />
                </FormField>

                <FormField
                    label="Professional Summary"
                    htmlFor="template_data.professional_summary"
                    error={errors.template_data?.professional_summary?.message}
                >
                    <textarea
                        id="template_data.professional_summary"
                        rows={5}
                        {...register("template_data.professional_summary")}
                        placeholder="Write a professional summary..."
                        className={textareaClasses}
                    />
                </FormField>
            </section>

            {/* Education */}
            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">
                            Education
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add educational qualifications.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            education.append({
                                degree: "",
                                institute: "",
                            })
                        }
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Add education
                    </button>
                </div>

                {education.fields.map((item, index) => (
                    <div
                        key={item.id}
                        className="space-y-4 rounded-lg border border-zinc-200 p-4"
                    >
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-zinc-800">
                                Education {index + 1}
                            </h4>

                            <button
                                type="button"
                                onClick={() => education.remove(index)}
                                className="text-sm text-red-600 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>

                        <FormField
                            label="Degree / Qualification"
                            htmlFor={`template_data.education.${index}.degree`}
                            error={
                                errors.template_data?.education?.[index]?.degree?.message
                            }
                        >
                            <input
                                id={`template_data.education.${index}.degree`}
                                {...register(`template_data.education.${index}.degree`)}
                                placeholder="e.g. Bachelor of Technology"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Institute"
                            htmlFor={`template_data.education.${index}.institute`}
                            error={
                                errors.template_data?.education?.[index]?.institute?.message
                            }
                        >
                            <input
                                id={`template_data.education.${index}.institute`}
                                {...register(`template_data.education.${index}.institute`)}
                                placeholder="e.g. University name"
                                className={inputClasses}
                            />
                        </FormField>
                    </div>
                ))}
            </section>

            {/* Languages and Skills */}
            <section className="space-y-5">
                <h3 className="text-sm font-semibold text-zinc-900">
                    Languages and Skills
                </h3>

                <StringArrayController
                    control={control}
                    name="template_data.languages"
                    label="Languages"
                    description="Add the languages the professional can communicate in."
                    placeholder="e.g. English"
                    maxItems={10}
                />

                <StringArrayController
                    control={control}
                    name="template_data.skill_summary"
                    label="Skill Summary"
                    description="Add the main skills to highlight in the profile."
                    placeholder="e.g. Frontend Development"
                    maxItems={30}
                />

                <StringArrayController
                    control={control}
                    name="template_data.core_technical_strengths"
                    label="Core Technical Strengths"
                    description="Add the professional's core technical strengths."
                    placeholder="e.g. React, Node.js, AWS"
                    maxItems={30}
                />
            </section>

            {/* Recent Experience */}
            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">
                            Recent Experience
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add recent companies, roles, and experience descriptions.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            recentExperience.append({
                                company: "",
                                role: "",
                                description: [""],
                            })
                        }
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Add experience
                    </button>
                </div>

                {recentExperience.fields.map((item, index) => (
                    <div
                        key={item.id}
                        className="space-y-4 rounded-lg border border-zinc-200 p-4"
                    >
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-zinc-800">
                                Recent Experience {index + 1}
                            </h4>

                            <button
                                type="button"
                                onClick={() => recentExperience.remove(index)}
                                className="text-sm text-red-600 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>

                        <FormField
                            label="Company"
                            htmlFor={`template_data.recent_experience.${index}.company`}
                            error={
                                errors.template_data?.recent_experience?.[index]?.company
                                    ?.message
                            }
                        >
                            <input
                                id={`template_data.recent_experience.${index}.company`}
                                {...register(
                                    `template_data.recent_experience.${index}.company`,
                                )}
                                placeholder="Company name"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Role"
                            htmlFor={`template_data.recent_experience.${index}.role`}
                            error={
                                errors.template_data?.recent_experience?.[index]?.role
                                    ?.message
                            }
                        >
                            <input
                                id={`template_data.recent_experience.${index}.role`}
                                {...register(
                                    `template_data.recent_experience.${index}.role`,
                                )}
                                placeholder="e.g. Senior Software Engineer"
                                className={inputClasses}
                            />
                        </FormField>

                        <StringArrayController
                            control={control}
                            name={
                                `template_data.recent_experience.${index}.description` as FieldPath<Template2FormValues>
                            }
                            label="Experience Description"
                            description="Add responsibilities or achievements for this role."
                            placeholder="Enter a responsibility or achievement"
                            maxItems={15}
                        />
                    </div>
                ))}
            </section>

            {/* Current Project Experience */}
            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">
                            Current Project Experience
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add details about current or recent projects.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            currentProjects.append({
                                company: "",
                                project_title: "",
                                date_range: "",
                                responsibilities: [""],
                            })
                        }
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Add project
                    </button>
                </div>

                {currentProjects.fields.map((item, index) => (
                    <div
                        key={item.id}
                        className="space-y-4 rounded-lg border border-zinc-200 p-4"
                    >
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-zinc-800">
                                Current Project {index + 1}
                            </h4>

                            <button
                                type="button"
                                onClick={() => currentProjects.remove(index)}
                                className="text-sm text-red-600 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>

                        <FormField
                            label="Company"
                            htmlFor={`template_data.current_project_experience.${index}.company`}
                            error={
                                errors.template_data?.current_project_experience?.[index]
                                    ?.company?.message
                            }
                        >
                            <input
                                id={`template_data.current_project_experience.${index}.company`}
                                {...register(
                                    `template_data.current_project_experience.${index}.company`,
                                )}
                                placeholder="Company name"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Project Title"
                            htmlFor={`template_data.current_project_experience.${index}.project_title`}
                            error={
                                errors.template_data?.current_project_experience?.[index]
                                    ?.project_title?.message
                            }
                        >
                            <input
                                id={`template_data.current_project_experience.${index}.project_title`}
                                {...register(
                                    `template_data.current_project_experience.${index}.project_title`,
                                )}
                                placeholder="Project title"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Date Range"
                            htmlFor={`template_data.current_project_experience.${index}.date_range`}
                            error={
                                errors.template_data?.current_project_experience?.[index]
                                    ?.date_range?.message
                            }
                            description="Optional. For example, Jan 2024 – Present."
                        >
                            <input
                                id={`template_data.current_project_experience.${index}.date_range`}
                                {...register(
                                    `template_data.current_project_experience.${index}.date_range`,
                                )}
                                placeholder="e.g. Jan 2024 – Present"
                                className={inputClasses}
                            />
                        </FormField>

                        <StringArrayController
                            control={control}
                            name={
                                `template_data.current_project_experience.${index}.responsibilities` as FieldPath<Template2FormValues>
                            }
                            label="Responsibilities"
                            description="Add responsibilities or contributions for this project."
                            placeholder="Enter a responsibility"
                            maxItems={20}
                        />
                    </div>
                ))}
            </section>

            {/* Previous Work Experience */}
            <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900">
                            Previous Work Experience
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                            Add previous projects and their technical details.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            previousExperience.append({
                                company: "",
                                project_title: "",
                                role: "",
                                technologies: [""],
                                responsibilities: [""],
                            })
                        }
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Add previous work
                    </button>
                </div>

                {previousExperience.fields.map((item, index) => (
                    <div
                        key={item.id}
                        className="space-y-4 rounded-lg border border-zinc-200 p-4"
                    >
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-zinc-800">
                                Previous Work {index + 1}
                            </h4>

                            <button
                                type="button"
                                onClick={() => previousExperience.remove(index)}
                                className="text-sm text-red-600 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>

                        <FormField
                            label="Company"
                            htmlFor={`template_data.previous_work_experience.${index}.company`}
                            error={
                                errors.template_data?.previous_work_experience?.[index]
                                    ?.company?.message
                            }
                        >
                            <input
                                id={`template_data.previous_work_experience.${index}.company`}
                                {...register(
                                    `template_data.previous_work_experience.${index}.company`,
                                )}
                                placeholder="Company name"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Project Title"
                            htmlFor={`template_data.previous_work_experience.${index}.project_title`}
                            error={
                                errors.template_data?.previous_work_experience?.[index]
                                    ?.project_title?.message
                            }
                        >
                            <input
                                id={`template_data.previous_work_experience.${index}.project_title`}
                                {...register(
                                    `template_data.previous_work_experience.${index}.project_title`,
                                )}
                                placeholder="Project title"
                                className={inputClasses}
                            />
                        </FormField>

                        <FormField
                            label="Role"
                            htmlFor={`template_data.previous_work_experience.${index}.role`}
                            error={
                                errors.template_data?.previous_work_experience?.[index]?.role
                                    ?.message
                            }
                        >
                            <input
                                id={`template_data.previous_work_experience.${index}.role`}
                                {...register(
                                    `template_data.previous_work_experience.${index}.role`,
                                )}
                                placeholder="e.g. Backend Developer"
                                className={inputClasses}
                            />
                        </FormField>

                        <StringArrayController
                            control={control}
                            name={
                                `template_data.previous_work_experience.${index}.technologies` as FieldPath<Template2FormValues>
                            }
                            label="Technologies"
                            description="Add technologies used in this project."
                            placeholder="e.g. Node.js"
                            maxItems={30}
                        />

                        <StringArrayController
                            control={control}
                            name={
                                `template_data.previous_work_experience.${index}.responsibilities` as FieldPath<Template2FormValues>
                            }
                            label="Responsibilities"
                            description="Add responsibilities or contributions for this project."
                            placeholder="Enter a responsibility"
                            maxItems={20}
                        />
                    </div>
                ))}
            </section>
        </section>
    );
}