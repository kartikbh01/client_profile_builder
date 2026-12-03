
import Link from "next/link";
import { FileUser } from "lucide-react";

export function AppHeader() {
    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="flex items-center gap-2"
                    aria-label="Client Profile Builder home"
                >
                    <div className="flex size-9 items-center justify-center rounded-lg bg-neutral-600 text-white">
                        <FileUser size={21} />
                    </div>

                    <span className="text-lg font-semibold tracking-tight text-gray-900">
                        Profile Builder
                    </span>
                </Link>
            </div>
        </header>
    );
}
