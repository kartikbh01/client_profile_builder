
import type { ReactNode } from "react";

interface FormFieldProps {
    label: string;
    htmlFor: string;
    error?: string;
    description?: string;
    children: ReactNode;
}

export function FormField({
    label,
    htmlFor,
    error,
    description,
    children,
}: FormFieldProps) {
    return (
        <div className="space-y-2">
            <label
                htmlFor={htmlFor}
                className="block text-sm font-medium text-zinc-800"
            >
                {label}
            </label>

            {children}

            {error ? (
                <p className="text-sm text-red-600" role="alert">
                    {error}
                </p>
            ) : description ? (
                <p className="text-xs text-zinc-500">
                    {description}
                </p>
            ) : null}
        </div>
    );
}
