
import Link from "next/link";

export default function ProfileNotFound() {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
            <h1 className="text-2xl font-semibold text-zinc-900">
                Profile not found
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
                The profile you're looking for doesn't exist or may have been deleted.
            </p>

            <Link
                href="/"
                className="mt-6 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700"
            >
                Back to Dashboard
            </Link>
        </div>
    );
}
