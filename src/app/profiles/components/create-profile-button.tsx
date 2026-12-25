"use client";

import { ArrowRight, Plus, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { PROFILE_TEMPLATE_LABELS, PROFILE_TEMPLATES } from "@/types/profile";
import template1Preview from "../../../../public/images/template-1-preview.png";
import template2Preview from "../../../../public/images/template-2-preview.png";

// When you click on "Create new profile" a dialog appears which helps you choose a template for your profile,
// it includes preview images of the templates to make it easy to decide.

const templateOptions = [
    {
        id: PROFILE_TEMPLATES.TEMPLATE_1,
        preview: template1Preview, // preview image for template-1 
        description: "A concise profile focused on skills, industry knowledge, and responsibilities.",
    },
    {
        id: PROFILE_TEMPLATES.TEMPLATE_2,
        preview: template2Preview, // preview image for template-2
        description: "A detailed profile with education, project history, and work experience.",
    },
];

type TemplateOption = (typeof templateOptions)[number];

export function CreateProfileButton() {
    const dialogRef = useRef<HTMLDialogElement>(null); // for dialog window
    const previewRef = useRef<HTMLDialogElement>(null); // for preview template dialog window 

    const [previewOption, setPreviewOption] = useState<(typeof templateOptions)[number]>(); // which template preview is being viewed in enlarged dialog

    return (
        <>
            <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => dialogRef.current?.showModal()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
                <Plus size={18} aria-hidden="true" />
                Create New Profile
            </button>

            <dialog
                ref={dialogRef}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close(); // close the dialog when clicked outside 
                }}
                aria-labelledby="choose-profile-template"
                className="m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto rounded-xl bg-white shadow-xl backdrop:bg-black/40"
            >
                <div className="p-4 sm:p-6 lg:p-8">
                    <div className="flex items-center justify-between gap-3">
                        <h2 id="choose-profile-template" className="text-lg font-semibold text-zinc-900">
                            Choose a profile template
                        </h2>
                        <button
                            type="button"
                            onClick={() => dialogRef.current?.close()} // close the dialog when 
                            aria-label="Close template picker"
                            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="mt-5 grid gap-6 md:grid-cols-2">
                        {templateOptions.map((option) => (
                            <TemplateCard
                                key={option.id}
                                option={option}
                                onPreview={(selectedOption) => {
                                    setPreviewOption(selectedOption);
                                    previewRef.current?.showModal();
                                }}
                                onNavigate={() => dialogRef.current?.close()}
                            />
                        ))}
                    </div>

                </div>
            </dialog>

            {/* Dialog for enlarged view of template preview */}
            <dialog
                ref={previewRef}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                aria-labelledby="profile-template-preview-title"
                className="m-auto max-h-[calc(100dvh-2rem)] w-fit max-w-[min(56rem,calc(100vw-2rem))] rounded-xl bg-white shadow-xl backdrop:bg-black/55"
            >
                <div className="p-4 sm:p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h2 id="profile-template-preview-title" className="text-lg font-semibold text-zinc-900">
                            {previewOption && `${PROFILE_TEMPLATE_LABELS[previewOption.id]} preview`}
                        </h2>
                        <button
                            type="button"
                            onClick={() => previewRef.current?.close()}
                            aria-label="Close preview"
                            className="inline-flex size-9 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>
                    {previewOption && (
                        <Image
                            src={previewOption.preview}
                            alt={`First PDF page of ${PROFILE_TEMPLATE_LABELS[previewOption.id]} with sample profile details`}
                            sizes="(max-width: 896px) 90vw, 850px"
                            className="mx-auto h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-xl border border-zinc-200"
                        />
                    )}
                </div>
            </dialog>
        </>
    );
}

function TemplateCard({
    option,
    onPreview,
    onNavigate,
}: {
    option: TemplateOption;
    onPreview: (option: TemplateOption) => void;
    onNavigate: () => void;
}) {
    const { id, description, preview } = option;
    const label = PROFILE_TEMPLATE_LABELS[id];

    return (
        <section className="flex min-w-0 flex-col rounded-xl border border-zinc-200 p-4">
            <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Enlarge ${label} preview`}
                onClick={() => onPreview(option)}
                className="group flex cursor-zoom-in flex-col rounded-xl bg-zinc-100 p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
            >
                <span className="flex h-[min(48vh,440px)] w-full items-center justify-center">
                    <Image
                        src={preview}
                        alt=""
                        sizes="(max-width: 767px) 85vw, (max-width: 1200px) 42vw, 510px"
                        className="h-auto max-h-full w-auto max-w-full rounded-xl"
                    />
                </span>
                <span className="mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 text-xs font-medium text-zinc-600 group-hover:text-zinc-900">
                    <ZoomIn size={16} aria-hidden="true" />
                    Enlarge preview
                </span>
            </button>
            <h3 className="mt-3 text-sm font-semibold text-zinc-900">{label}</h3>
            <p className="mt-1 grow text-sm text-zinc-600">{description}</p>
            <Link
                href={{ pathname: "/profiles/new", query: { template: id } }}
                onNavigate={onNavigate}
                className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700 active:bg-zinc-800"
            >
                Use {label}
                <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
            </Link>
        </section>
    );
}
