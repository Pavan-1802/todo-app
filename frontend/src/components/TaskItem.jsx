import { useState } from "react"
import {
    ChevronDown,
    ChevronUp,
    Pencil,
    Trash2,
    Check,
    X,
    Calendar,
    AlignLeft,
    CheckCircle2,
    Clock,
} from "lucide-react"
import { formatDate } from "../../utils"
import ConfirmationModal from "./ConfirmationModal"

export default function TaskItem({ task, onSave, onDelete, onToggleStatus }) {
    const [showDetails, setShowDetails] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [showModal, setShowModal] = useState(false)

    const [editTitle, setEditTitle] = useState(task.title)
    const [editDescription, setEditDescription] = useState(task.description)
    const [editDueDate, setEditDueDate] = useState(task.dueDate)

    const isCompleted = task.status === "completed"

    const handleSave = () => {
        onSave({ ...task, title: editTitle, description: editDescription, dueDate: editDueDate })
        setIsEditing(false)
    }

    const handleCancelEdit = () => {
        setEditTitle(task.title)
        setEditDescription(task.description)
        setEditDueDate(task.dueDate)
        setIsEditing(false)
    }

    return (
        <>
            <div
                className={`w-full border rounded-xl bg-white transition-all duration-200 ${isCompleted
                        ? "border-blue-100 opacity-70"
                        : "border-blue-200 hover:border-blue-400"
                    }`}
            >
                <div className="flex items-center gap-3 px-4 py-3">

                    <button
                        onClick={() => onToggleStatus(task._id, isCompleted ? "pending" : "completed")}
                        title={isCompleted ? "Mark as pending" : "Mark as done"}
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isCompleted
                                ? "bg-blue-600 border-blue-600 text-white"
                                : "border-blue-300 hover:border-blue-600"
                            }`}
                    >
                        {isCompleted && <Check size={12} strokeWidth={3} />}
                    </button>

                    <div className="flex-1 min-w-0">
                        {isEditing ? (
                            <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="w-full text-sm font-medium text-blue-900 border-b border-blue-400 bg-transparent outline-none pb-0.5"
                                autoFocus
                            />
                        ) : (
                            <p
                                className={`text-sm font-medium truncate ${isCompleted
                                        ? "line-through text-blue-400"
                                        : "text-blue-900"
                                    }`}
                            >
                                {task.title}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                        {isEditing ? (
                            <>
                                <button
                                    onClick={handleSave}
                                    title="Save"
                                    className="p-1.5 rounded-lg bg-yellow-400 text-blue-900 hover:bg-yellow-500 transition-colors"
                                >
                                    <Check size={14} strokeWidth={2.5} />
                                </button>
                                <button
                                    onClick={handleCancelEdit}
                                    title="Cancel"
                                    className="p-1.5 rounded-lg text-blue-600 bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors"
                                >
                                    <X size={14} strokeWidth={2.5} />
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => {
                                        setIsEditing(true)
                                        setShowDetails(true)
                                    }}
                                    title="Edit"
                                    className="p-1.5 rounded-lg text-blue-400 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                                >
                                    <Pencil size={14} />
                                </button>
                                <button
                                    onClick={() => setShowModal(true)}
                                    title="Delete"
                                    className="p-1.5 rounded-lg text-blue-300 hover:text-yellow-600 hover:bg-yellow-50 transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </>
                        )}

                        <button
                            onClick={() => setShowDetails(!showDetails)}
                            title={showDetails ? "Collapse" : "Expand"}
                            className="p-1.5 rounded-lg text-blue-400 hover:text-blue-700 hover:bg-blue-50 transition-colors ml-1"
                        >
                            {showDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                    </div>
                </div>

                {showDetails && (
                    <div className="border-t border-blue-100 px-4 py-3 space-y-3">

                        <div className="flex items-start gap-2">
                            <AlignLeft size={14} className="text-blue-400 mt-0.5 flex-shrink-0" />
                            {isEditing ? (
                                <textarea
                                    value={editDescription}
                                    onChange={(e) => setEditDescription(e.target.value)}
                                    rows={2}
                                    placeholder="Description…"
                                    className="flex-1 text-sm text-blue-900 border border-blue-200 rounded-lg px-2 py-1 bg-blue-50 outline-none focus:border-blue-500 resize-none"
                                />
                            ) : (
                                <p className="text-sm text-blue-600 leading-relaxed">
                                    {task.description || (
                                        <span className="italic text-blue-300">No description</span>
                                    )}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-blue-400 flex-shrink-0" />
                            {isEditing ? (
                                <input
                                    type="date"
                                    value={editDueDate}
                                    onChange={(e) => setEditDueDate(e.target.value)}
                                    className="text-sm text-blue-900 border border-blue-200 rounded-lg px-2 py-1 bg-blue-50 outline-none focus:border-blue-500"
                                />
                            ) : (
                                <p className="text-sm text-blue-600">
                                    {formatDate(task.dueDate) || (
                                        <span className="italic text-blue-300">No due date</span>
                                    )}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            {isCompleted ? (
                                <CheckCircle2 size={14} className="text-blue-600" />
                            ) : (
                                <Clock size={14} className="text-yellow-500" />
                            )}
                            <span
                                className={`text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${isCompleted
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-yellow-100 text-yellow-700"
                                    }`}
                            >
                                {task.status}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {showModal && (
                <ConfirmationModal
                    onConfirm={() => {
                        onDelete(task._id)
                        setShowModal(false)
                    }}
                    onCancel={() => setShowModal(false)}
                />
            )}
        </>
    )
}