export default function Loading() {
    return (
        <div
            className="flex min-h-[50vh] w-full items-center justify-center"
            role="status"
            aria-label="Loading"
        >
            <span className="animate-pulse">Loading profile...</span>
        </div>
    );
}
