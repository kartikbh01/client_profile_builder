
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Download, Pencil } from "lucide-react";

import { ProfileTemplate } from "../templates/profile-template";
import FallbackUI from "@/components/ui/fallbackUI";

interface ProfileDetailPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProfileDetailPage({
    params,
}: ProfileDetailPageProps) {
    const { id } = await params;

    return (
        <div className="space-y-6 py-8">
            <div className="flex items-center justify-between gap-4">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                >
                    <ArrowLeft size={16} />
                    Back to Dashboard
                </Link>

                <div className="flex items-center gap-3">
                    <Link
                        href={`/profiles/${id}/edit`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                    >
                        <Pencil size={15} />
                        Edit Profile
                    </Link>

                    <a
                        href={`/api/profiles/${id}/pdf`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                    >
                        <Download size={16} />
                        Download PDF
                    </a>
                </div>
            </div>
            <Suspense fallback={<FallbackUI text="Profile" />}>
                {/* instead of fetching the data in this component(parent) and then passing the results to <ProfileTemplate/> (child) (doing this will make it a blocking route), fetch it from the component that actually uses that data, 
                by doing this we can Pre-render static content like headlines and other parts as much as possible, while the dynamic content streams in as soon as it's available */}
                <ProfileTemplate id={id} />
            </Suspense>
        </div>
    );
}
