
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Eye,
    Pencil,
    Trash2,
    MapPin,
    CalendarDays,
    X,
} from "lucide-react";

import type { ProfileCardData } from "@/types/profile";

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

    // Open or close the native dialog.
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
                    result.error ?? "Unable to delete this profile. Please try again."
                );
                return;
            }

            // Close the dialog after successful deletion.
            dialogRef.current?.close();

            // Fetch updated dashboard data.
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

    // Close the dialog when the component unmounts.
    useEffect(() => {
        return () => {
            dialogRef.current?.close();
        };
    }, []);

    return (
        <>
            <article className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-neutral-200 hover:shadow-md">
                {/* Profile identity */}
                <div className="flex items-start gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-lg font-semibold text-zinc-700">
                        {profile.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                        <h2 className="truncate font-semibold text-gray-900">
                            {profile.name}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {profile.role}
                        </p>
                    </div>
                </div>

                {/* Profile information */}
                <div className="mt-5 space-y-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="shrink-0 text-gray-400" />
                        <span>{profile.place}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <CalendarDays
                            size={16}
                            className="shrink-0 text-gray-400"
                        />
                        <span>Updated {updatedDate}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-1 border-t border-gray-100 pt-4">
                    <Link
                        href={`/profiles/${profile.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                    >
                        <Eye size={16} />
                        View
                    </Link>

                    <Link
                        href={`/profiles/${profile.id}/edit`}
                        aria-label={`Edit ${profile.name}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                    >
                        <Pencil size={16} />
                        Edit
                    </Link>

                    <button
                        type="button"
                        onClick={openDeleteDialog}
                        aria-label={`Delete ${profile.name}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                        <Trash2 size={16} />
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
                    // Prevent closing while the deletion request is running.
                    if (isDeleting) {
                        event.preventDefault();
                    }
                }}
                onClick={(event) => {
                    // Close when clicking the backdrop.
                    if (
                        event.target === dialogRef.current &&
                        !isDeleting
                    ) {
                        closeDeleteDialog();
                    }
                }}
                className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/40"
            >
                {/* Dialog header */}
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
                            className="mt-2 text-sm leading-6 text-zinc-600"
                        >
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-zinc-900">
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
                        className="rounded-md p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Error message */}
                {deleteError && (
                    <p
                        role="alert"
                        className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                    >
                        {deleteError}
                    </p>
                )}

                {/* Dialog actions */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        disabled={isDeleting}
                        onClick={closeDeleteDialog}
                        className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        disabled={isDeleting}
                        onClick={handleDelete}
                        className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-700 border border-red-600 transition hover:bg-red-50"
                    >
                        {isDeleting ? "Deleting..." : "Delete Profile"}
                    </button>
                </div>
            </dialog>
        </>
    );
}
