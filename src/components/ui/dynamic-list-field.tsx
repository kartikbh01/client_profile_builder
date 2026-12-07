
"use client";

import {
    useFieldArray,
    type Control,
    type FieldArrayPath,
    type FieldPath,
    type FieldErrors,
    type UseFormRegister,
} from "react-hook-form";

import type { ProfileFormValues } from "@/lib/validations/profile";
import { X } from "lucide-react";

interface DynamicListFieldProps {
    control: Control<ProfileFormValues>;
    register: UseFormRegister<ProfileFormValues>;
    errors: FieldErrors<ProfileFormValues>;
    name: "industry_knowledge" | "languages" | "experience_summary" | "technology_skills";
    label: string;
    description: string;
    placeholder: string;
    maxItems: number;
}

export function DynamicListField({
    control,
    register,
    errors,
    name,
    label,
    description,
    placeholder,
    maxItems,
}: DynamicListFieldProps) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: name as FieldArrayPath<ProfileFormValues>,
    });

    const fieldErrors = errors[name];

    const arrayError =
        fieldErrors && "message" in fieldErrors
            ? fieldErrors.message
            : undefined;

    return (
        <div className="space-y-3">
            <div>
                <h3 className="text-sm font-medium text-zinc-800">
                    {label} <span className="text-zinc-500">*</span>
                </h3>

                <p className="mt-1 text-xs text-zinc-500">
                    {description}
                </p>
            </div>

            <div className="space-y-3">
                {fields.map((field, index) => {
                    const fieldName =
                        `${name}.${index}.value` as FieldPath<ProfileFormValues>;

                    const itemError =
                        errors[name]?.[index] &&
                            "value" in errors[name]![index]!
                            ? errors[name]![index]!.value?.message
                            : undefined;

                    return (
                        <div key={field.id}>
                            <div className="flex items-start gap-2">
                                <div className="min-w-0 flex-1">
                                    <input
                                        {...register(fieldName)}
                                        placeholder={placeholder}
                                        className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-100 focus:shadow-md"
                                    />

                                    {itemError && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {String(itemError)}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    disabled={fields.length === 1}
                                    aria-label={`Remove ${label} item ${index + 1}`}
                                    className="rounded-lg border border-zinc-200 p-2.5 text-zinc-500 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <X size={15} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {arrayError && (
                <p className="text-sm text-red-600" role="alert">
                    {String(arrayError)}
                </p>
            )}

            <button
                type="button"
                onClick={() => append({ value: "" })}
                disabled={fields.length >= maxItems}
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <span aria-hidden="true">+</span>
                Add {label}
            </button>

            <p className="text-xs text-zinc-400">
                {fields.length} / {maxItems} items
            </p>
        </div>
    );
}
