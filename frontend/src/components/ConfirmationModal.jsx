import { Trash2, X } from "lucide-react"

export default function ConfirmationModal({ onConfirm, onCancel }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/40 px-4">
            <div className="relative w-full max-w-sm bg-white border border-blue-100 rounded-xl shadow-lg p-6">
                <button
                    onClick={onCancel}
                    className="absolute top-4 right-4 text-blue-300 hover:text-blue-700 transition-colors"
                    aria-label="Close"
                >
                    <X size={18} />
                </button>

                <div className="flex items-center justify-center w-12 h-12 bg-yellow-400 rounded-full mb-4 mx-auto">
                    <Trash2 size={22} className="text-blue-900" />
                </div>

                <h2 className="text-center text-lg font-semibold text-blue-900 mb-1">
                    Delete Task
                </h2>
                <p className="text-center text-sm text-blue-500 mb-6">
                    Are you sure you want to delete this task? This action cannot be undone.
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-2 text-sm font-medium text-blue-900 bg-yellow-400 rounded-lg hover:bg-yellow-500 transition-colors"
                    >
                        Yes, Delete
                    </button>
                </div>
            </div>
        </div>
    )
}