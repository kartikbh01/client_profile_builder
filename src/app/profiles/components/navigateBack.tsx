'use client'

import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function BackButton() {
    const router = useRouter()

    return (
        <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 my-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
        >
            <ArrowLeft size={16} />
            Go back
        </button>
    )
}