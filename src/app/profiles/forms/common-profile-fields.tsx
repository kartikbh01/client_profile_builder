"use client";

import type {
    FieldErrors,
    FieldValues,
    UseFormRegister,
} from "react-hook-form";

import { FormField } from "@/app/profiles/forms/form-field";

interface CommonProfileFieldsProps<T extends FieldValues> {
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
}

const inputClasses =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-200 focus:ring-2 focus:ring-zinc-100";

export function CommonProfileFields<T extends FieldValues>({
    register,
    errors,
}: CommonProfileFieldsProps<T>) {
    const commonErrors = errors as FieldErrors<{
        name: string;
        role: string;
        place: string;
    }>;

    return (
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
                <FormField label="Name" htmlFor="name" error={commonErrors.name?.message}>
                    <input
                        id="name"
                        {...register("name" as never)}
                        placeholder="Enter full name"
                        className={inputClasses}
                    />
                </FormField>

                <FormField label="Role" htmlFor="role" error={commonErrors.role?.message}>
                    <input
                        id="role"
                        {...register("role" as never)}
                        placeholder="e.g. Senior React Developer"
                        className={inputClasses}
                    />
                </FormField>

                <div className="sm:col-span-2">
                    <FormField
                        label="Place"
                        htmlFor="place"
                        error={commonErrors.place?.message}
                    >
                        <input
                            id="place"
                            {...register("place" as never)}
                            placeholder="e.g. Bengaluru, India"
                            className={inputClasses}
                        />
                    </FormField>
                </div>
            </div>
        </section>
    );
}