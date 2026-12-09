
export default function Loading() {
    return (
        <div
            className="flex min-h-[50vh] w-full items-center justify-center"
            role="status"
            aria-label="Loading"
        >
            <div className="flex items-center gap-3">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                <span className="text-sm text-muted-foreground animate-pulse">
                    Loading...
                </span>
            </div>
        </div>
    );
}
