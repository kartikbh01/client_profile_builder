export default function FallbackUI({ text }: { text: string }) {
    return (
        < div className="flex min-h-[50vh] w-full items-center justify-center" >
            <div className="flex items-center gap-3" role="status">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                <span className="text-sm text-muted-foreground animate-pulse">
                    Loading {text}...
                </span>
            </div>
        </div >
    )


}