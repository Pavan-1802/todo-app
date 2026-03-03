import { useState } from "react"
import { X, Plus, AlignLeft, Calendar, Tag } from "lucide-react"

const EMPTY_FORM = { title: "", description: "", dueDate: new Date().toISOString().split("T")[0] }

export default function TaskModal({ onClose, onCreate }) {
    const [form, setForm] = useState(EMPTY_FORM)
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        if (error) setError("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.title.trim()) {
            setError("Task title is required.")
            return
        }

        setSubmitting(true)
        try {
            await onCreate({ ...form, title: form.title.trim(), status: "pending" })
            onClose()
        } catch {
            setError("Failed to create task. Please try again.")
        } finally {
            setSubmitting(false)
        }
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/40 px-4"
            onClick={handleBackdropClick}
        >
            <div className="relative w-full max-w-md bg-white border border-blue-100 rounded-xl shadow-lg">

                <div className="flex items-center justify-between px-6 py-4 border-b border-blue-100">
                    <div className="flex items-center gap-2">
                        <h2 className="text-base font-semibold text-blue-900">New Task</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-blue-300 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                        aria-label="Close"
                    >
                        <X size={16} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="px-6 py-5 space-y-4">

                        <div>
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1.5">
                                <Tag size={11} />
                                Title <span className="text-yellow-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g. Design the landing page"
                                autoFocus
                                className={`w-full text-sm text-blue-900 placeholder-blue-300 bg-blue-50 border rounded-lg px-3 py-2 outline-none transition-colors ${error
                                        ? "border-yellow-400 focus:border-yellow-500"
                                        : "border-blue-200 focus:border-blue-500"
                                    }`}
                            />
                            {error && (
                                <p className="mt-1.5 text-xs text-yellow-600 font-medium">{error}</p>
                            )}
                        </div>

                        <div>
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1.5">
                                <AlignLeft size={11} />
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Add more details about this task…"
                                rows={3}
                                className="w-full text-sm text-blue-900 placeholder-blue-300 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 transition-colors resize-none"
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1.5">
                                <Calendar size={11} />
                                Due Date
                            </label>
                            <input
                                type="date"
                                name="dueDate"
                                value={form.dueDate}
                                onChange={handleChange}
                                className="w-full text-sm text-blue-900 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-blue-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-blue-900 bg-yellow-400 rounded-lg hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {submitting ? (
                                <>
                                    <span className="w-3.5 h-3.5 border-2 border-blue-900/30 border-t-blue-900 rounded-full animate-spin" />
                                    Creating…
                                </>
                            ) : (
                                <>
                                    <Plus size={15} strokeWidth={2.5} />
                                    Create Task
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
