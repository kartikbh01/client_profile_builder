
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowUpRight,
    CalendarDays,
    MapPin,
    Pencil,
    Trash2,
    X,
} from "lucide-react";

import {
    PROFILE_TEMPLATE_LABELS,
    type ProfileCardData,
} from "@/types/profile";

interface ProfileCardProps {
    profile: ProfileCardData;
}

export function ProfileCard({ profile }: ProfileCardProps) {
    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);

    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    const updatedDate = new Date(profile.updated_at).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );

    function openDeleteDialog() {
        setDeleteError(null);
        dialogRef.current?.showModal();
    }

    function closeDeleteDialog() {
        if (isDeleting) return;

        dialogRef.current?.close();
        setDeleteError(null);
    }

    async function handleDelete() {
        if (isDeleting) return;

        setIsDeleting(true);
        setDeleteError(null);

        try {
            const response = await fetch(`/api/profiles/${profile.id}`, {
                method: "DELETE",
            });

            const result: { message?: string; error?: string } =
                await response.json();

            if (!response.ok) {
                setDeleteError(
                    result.error ??
                    "Unable to delete this profile. Please try again."
                );
                return;
            }

            dialogRef.current?.close();
            router.refresh();
        } catch (error) {
            console.error("Profile deletion failed:", error);

            setDeleteError(
                "Something went wrong. Please check your connection and try again."
            );
        } finally {
            setIsDeleting(false);
        }
    }

    useEffect(() => {
        return () => {
            dialogRef.current?.close();
        };
    }, []);

    return (
        <>
            <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300">

                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-zinc-900">
                            {profile.name}
                        </h2>

                        <p className="mt-1 truncate text-sm text-zinc-500">
                            {profile.role}
                        </p>
                    </div>
                    <span className="shrink-0 rounded-2xl border border-zinc-300 bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                        {PROFILE_TEMPLATE_LABELS[profile.template]}
                    </span>
                </div>

                {/* Metadata */}
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
                    <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-zinc-400" />
                        <span>{profile.place}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <CalendarDays size={14} className="text-zinc-400" />
                        <span>Updated {updatedDate}</span>
                    </div>
                </div>

                {/* Actions */}

                {/* Actions */}
                <div className="mt-5 flex items-center gap-4 border-t border-zinc-100 pt-4">
                    <Link
                        href={`/profiles/${profile.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900"
                    >
                        {/* <Eye size={15} strokeWidth={1.8} /> */}
                        <ArrowUpRight size={15} strokeWidth={1.8} />
                        View
                    </Link>

                    <Link
                        href={`/profiles/${profile.id}/edit`}
                        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
                        aria-label={`Edit ${profile.name}`}
                    >
                        <Pencil size={14} strokeWidth={1.8} />
                        Edit
                    </Link>

                    <button
                        type="button"
                        onClick={openDeleteDialog}
                        className="ml-auto inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-red-600"
                        aria-label={`Delete ${profile.name}`}
                    >
                        <Trash2 size={14} strokeWidth={1.8} />
                        Delete
                    </button>
                </div>

            </article>

            {/* Delete confirmation dialog */}
            <dialog
                ref={dialogRef}
                aria-labelledby="delete-dialog-title"
                aria-describedby="delete-dialog-description"
                onCancel={(event) => {
                    if (isDeleting) event.preventDefault();
                }}
                onClick={(event) => {
                    if (
                        event.target === dialogRef.current &&
                        !isDeleting
                    ) {
                        closeDeleteDialog();
                    }
                }}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/40"
            >
                <div className="flex items-start justify-between">
                    <div>
                        <h2
                            id="delete-dialog-title"
                            className="text-lg font-semibold text-zinc-900"
                        >
                            Delete profile?
                        </h2>

                        <p
                            id="delete-dialog-description"
                            className="mt-2 text-sm leading-6 text-zinc-500"
                        >
                            Are you sure you want to delete{" "}
                            <span className="font-medium text-zinc-900">
                                {profile.name}
                            </span>
                            's profile? This action cannot be undone.
                        </p>
                    </div>

                    <button
                        type="button"
                        disabled={isDeleting}
                        onClick={closeDeleteDialog}
                        aria-label="Close dialog"
                        className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-50"
                    >
                        <X size={18} />
                    </button>
                </div>

                {deleteError && (
                    <p
                        role="alert"
                        className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                    >
                        {deleteError}
                    </p>
                )}

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        disabled={isDeleting}
                        onClick={closeDeleteDialog}
                        className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        disabled={isDeleting}
                        onClick={handleDelete}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                    >
                        {isDeleting ? "Deleting..." : "Delete profile"}
                    </button>
                </div>
            </dialog>
        </>
    );
}
