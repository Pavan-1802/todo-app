export default function LoadingSpinner() {
    return (
        <div className="flex flex-col justify-center items-center h-[80vh] gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-blue-600 tracking-widest uppercase">Loading…</p>
        </div>
    )
}