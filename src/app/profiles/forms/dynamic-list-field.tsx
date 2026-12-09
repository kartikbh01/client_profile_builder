
"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface DynamicListFieldProps {
    value: string[];
    onChange: (value: string[]) => void;
    label: string;
    description: string;
    placeholder: string;
    maxItems: number;
    error?: string;
    itemErrors?: (string | undefined)[];
}

export function DynamicListField({
    value,
    onChange,
    label,
    description,
    placeholder,
    maxItems,
    error,
    itemErrors = [],
}: DynamicListFieldProps) {
    const items = value ?? [""];
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const pendingFocusIndex = useRef<number | null>(null);

    // Focus the requested input after React renders the updated list.
    useEffect(() => {
        if (pendingFocusIndex.current !== null) {
            inputRefs.current[pendingFocusIndex.current]?.focus();
            pendingFocusIndex.current = null;
        }
    }, [items.length]);

    const addItem = () => {
        if (items.length >= maxItems) return;

        const newIndex = items.length;
        pendingFocusIndex.current = newIndex;
        onChange([...items, ""]);
    };

    const removeItem = (index: number) => {
        if (index < 0 || index >= items.length) return;

        const updatedItems = items.filter(
            (_, itemIndex) => itemIndex !== index,
        );

        if (updatedItems.length > 0) {
            pendingFocusIndex.current = Math.min(
                index,
                updatedItems.length - 1,
            );
        } else {
            pendingFocusIndex.current = null;
        }

        onChange(updatedItems);
    };

    const updateItem = (index: number, nextValue: string) => {
        const updatedItems = [...items];
        updatedItems[index] = nextValue;
        onChange(updatedItems);
    };

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>,
        index: number,
    ) => {
        // Ctrl + Enter (Windows/Linux) or Cmd + Enter (macOS):
        // add another entry and focus it.
        if (
            event.key === "Enter" &&
            (event.ctrlKey || event.metaKey)
        ) {
            event.preventDefault();
            addItem();
            return;
        }

        // Escape: remove the focused entry and focus a nearby entry.
        if (event.key === "Escape") {
            event.preventDefault();
            removeItem(index);
        }
    };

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
                {items.map((item, index) => (
                    <div key={index}>
                        <div className="flex items-start gap-2">
                            <div className="min-w-0 flex-1">
                                <input
                                    ref={(element) => {
                                        inputRefs.current[index] = element;
                                    }}
                                    value={item}
                                    onChange={(event) =>
                                        updateItem(index, event.target.value)
                                    }
                                    onKeyDown={(event) =>
                                        handleKeyDown(event, index)
                                    }
                                    placeholder={placeholder}
                                    aria-invalid={Boolean(itemErrors[index])}
                                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-100"
                                />

                                {itemErrors[index] && (
                                    <p className="mt-1 text-xs text-red-600" role="alert">
                                        {itemErrors[index]}
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => removeItem(index)}
                                aria-label={`Remove ${label} item ${index + 1}`}
                                title="Remove entry (Esc)"
                                className="rounded-lg border border-zinc-200 p-2.5 text-zinc-500 transition-colors hover:bg-zinc-100"
                            >
                                <X size={15} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {error && (
                <p className="text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                    type="button"
                    onClick={addItem}
                    disabled={items.length >= maxItems}
                    className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-blue-500 transition-colors hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                    <span aria-hidden="true" className="text-base leading-none">
                        +
                    </span>
                    Add {label}
                </button>

                <p className="text-xs text-zinc-400">
                    {items.length} / {maxItems} items
                </p>
            </div>
        </div>
    );
}
