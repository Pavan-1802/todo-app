import { useState, useEffect } from "react"
import { Plus, ClipboardList, ChevronLeft, ChevronRight } from "lucide-react"
import TaskItem from "../components/TaskItem"
import TaskModal from "../components/TaskModal"
import LoadingSpinner from "../components/LoadingSpinner"
import toast, { Toaster } from "react-hot-toast"
import { useParams, useNavigate } from "react-router"

export default function TaskList() {
    const { page } = useParams()
    const currentPage = parseInt(page) || 1
    const navigate = useNavigate()

    const [tasks, setTasks] = useState([])
    const [pagination, setPagination] = useState(null)
    const [loading, setLoading] = useState(true)
    const [showTaskModal, setShowTaskModal] = useState(false)

    const getTasks = async () => {
        setLoading(true)
        try {
            const response = await fetch(`http://localhost:3000/tasks?page=${currentPage}`)
            const data = await response.json()
            setTasks(data.tasks)
            setPagination(data.pagination)
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    const deleteTask = async (id) => {
        try {
            await fetch(`http://localhost:3000/tasks/${id}`, { method: "DELETE" })
            if (tasks.length === 1 && currentPage > 1) {
                navigate(`/${currentPage - 1}`)
            } else {
                setTasks((prev) => prev.filter((task) => task._id !== id))
                setPagination((prev) => prev ? { ...prev, totalTasks: prev.totalTasks - 1 } : prev)
            }
            toast.success("Task deleted")
        } catch (error) {
            toast.error(error.message)
        }
    }

    const toggleTaskStatus = async (id, status) => {
        try {
            await fetch(`http://localhost:3000/tasks/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            })
            setTasks((prev) => prev.map((task) => (task._id === id ? { ...task, status } : task)))
            toast.success("Task status updated")
        } catch (error) {
            toast.error(error.message)
        }
    }

    const editTask = async (updatedTask) => {
        try {
            await fetch(`http://localhost:3000/tasks/${updatedTask._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedTask),
            })
            setTasks((prev) => prev.map((task) => (task._id === updatedTask._id ? updatedTask : task)))
            toast.success("Task updated")
        } catch (error) {
            toast.error(error.message)
        }
    }

    const createTask = async (newTask) => {
        try {
            const response = await fetch("http://localhost:3000/tasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newTask),
            })
            if (!response.ok) throw new Error("Failed to create task")
            const created = await response.json()
            setTasks((prev) => [created, ...prev])
            setPagination((prev) => prev ? { ...prev, totalTasks: prev.totalTasks + 1 } : prev)
            toast.success("Task created")
        } catch (error) {
            toast.error(error.message)
            throw error
        }
    }

    useEffect(() => {
        getTasks()
    }, [currentPage])

    const completedCount = tasks.filter((t) => t.status === "completed").length

    return (
        <div className="min-h-screen bg-blue-50">
            <header className="bg-white border-b border-blue-100">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ClipboardList size={16} className="text-white" />
                        </div>
                        <span className="text-lg font-bold text-blue-900 tracking-tight">Taskly</span>
                    </div>

                    <button
                        onClick={() => setShowTaskModal(true)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-yellow-400 text-blue-900 text-sm font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
                    >
                        <Plus size={16} />
                        <span className="hidden sm:inline">Create Task</span>
                        <span className="sm:hidden">New</span>
                    </button>
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
                {loading ? (
                    <LoadingSpinner />
                ) : tasks.length > 0 ? (
                    <>
                        <div className="flex items-center justify-between mb-5">
                            <span className="text-xs text-blue-400 font-medium">
                                {completedCount} completed on this page
                            </span>
                        </div>

                        <div className="space-y-2">
                            {tasks.map((task) => (
                                <TaskItem
                                    key={task._id}
                                    task={task}
                                    onDelete={deleteTask}
                                    onSave={editTask}
                                    onToggleStatus={toggleTaskStatus}
                                />
                            ))}
                        </div>

                        {pagination && pagination.totalPages > 1 && (
                            <div className="flex items-center justify-between mt-6">
                                <button
                                    onClick={() => navigate(`/${currentPage - 1}`)}
                                    disabled={!pagination.hasPrevPage}
                                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-white border-blue-200 text-blue-700 hover:bg-blue-50 disabled:hover:bg-white"
                                >
                                    <ChevronLeft size={15} />
                                    Previous
                                </button>

                                <span className="text-xs font-semibold text-blue-500">
                                    Page {pagination.currentPage} of {pagination.totalPages}
                                </span>

                                <button
                                    onClick={() => navigate(`/${currentPage + 1}`)}
                                    disabled={!pagination.hasNextPage}
                                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-white border-blue-200 text-blue-700 hover:bg-blue-50 disabled:hover:bg-white"
                                >
                                    Next
                                    <ChevronRight size={15} />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                            <ClipboardList size={24} className="text-blue-400" />
                        </div>
                        <h2 className="text-base font-semibold text-blue-900 mb-1">No tasks yet</h2>
                        <p className="text-sm text-blue-400 mb-6">Create your first task to get started.</p>
                        <button
                            onClick={() => setShowTaskModal(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-yellow-400 text-blue-900 text-sm font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
                        >
                            <Plus size={16} />
                            Create Task
                        </button>
                    </div>
                )}
            </main>

            {showTaskModal && (
                <TaskModal
                    onClose={() => setShowTaskModal(false)}
                    onCreate={createTask}
                />
            )}

            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: "#1e3a5f",
                        color: "#fff",
                        fontSize: "13px",
                        borderRadius: "8px",
                    },
                }}
            />
        </div>
    )
}
