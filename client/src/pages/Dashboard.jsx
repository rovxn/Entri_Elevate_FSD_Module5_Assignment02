import axios from "../api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
            return;
        }
        fetchTasks();
    }, [navigate]);

    const fetchTasks = async () => {
        try {
            const res = await axios.get("/tasks");
            setTasks(res.data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) navigate("/");
        }
    };

    const addTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        try {
            const res = await axios.post("/tasks", { title: newTask });
            setTasks([res.data, ...tasks]);
            setNewTask("");
        } catch (err) {
            console.error(err);
        }
    };

    const toggleTask = async (id, completed) => {
        try {
            const res = await axios.put(`/tasks/${id}`, { completed: !completed });
            setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`/tasks/${id}`);
            setTasks(tasks.filter((t) => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 flex flex-col">
            <Navbar />

            {/* Mobile-friendly container: Remove overkill horizontal padding on tiny screens */}
            <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-6 sm:py-10">

                {/* Header Section: Stack on mobile, side-by-side on desktop */}
                <div className="flex flex-col gap-2 mb-8 px-2">
                    <div className="flex items-end justify-between">
                        <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">Today</h2>
                        <div className="bg-zinc-900 text-white text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full shadow-sm">
                            {tasks.filter(t => !t.completed).length} Pending
                        </div>
                    </div>
                    <p className="text-zinc-500 text-sm font-medium">Keep moving forward.</p>
                </div>

                {/* Task Input: Stays focused and prominent */}
                <div className="mb-10 group">
                    <form onSubmit={addTask} className="relative flex items-center">
                        <input
                            className="w-full p-5 pr-16 bg-white border border-zinc-200 rounded-[1.5rem] focus:ring-4 focus:ring-zinc-100 focus:border-zinc-300 outline-none transition-all text-zinc-900 placeholder:text-zinc-300 shadow-sm text-base sm:text-lg"
                            placeholder="What's next?"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-zinc-900 text-white rounded-2xl hover:bg-zinc-800 active:scale-95 transition-all shadow-md"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                            </svg>
                        </button>
                    </form>
                </div>

                {/* Task List */}
                <div className="space-y-3">
                    {tasks.length === 0 ? (
                        <div className="py-20 flex flex-col items-center text-center px-4">
                            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-zinc-100">
                                <svg className="w-10 h-10 text-zinc-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <h3 className="text-zinc-900 font-bold text-lg">Your list is empty</h3>
                            <p className="text-zinc-400 text-sm mt-1 max-w-[200px]">Add your first task above to get started.</p>
                        </div>
                    ) : (
                        tasks.map((t) => (
                            <div
                                key={t._id}
                                className={`flex items-center gap-4 p-4 sm:p-5 bg-white border border-zinc-100 rounded-[1.25rem] transition-all group hover:border-zinc-200 hover:shadow-md active:bg-zinc-50 ${t.completed ? 'opacity-80' : ''}`}
                            >
                                {/* Custom Checkbox: Big touch target for mobile */}
                                <label className="relative flex items-center justify-center cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={t.completed}
                                        onChange={() => toggleTask(t._id, t.completed)}
                                        className="peer appearance-none h-7 w-7 sm:h-8 sm:w-8 rounded-xl border-2 border-zinc-200 bg-white checked:bg-zinc-900 checked:border-zinc-900 transition-all cursor-pointer"
                                    />
                                    <svg
                                        className="absolute h-4 w-4 sm:h-5 sm:w-5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </label>

                                {/* Task Title: Wrapped instead of truncated for better mobile reading */}
                                <span
                                    className={`flex-1 text-base sm:text-lg font-semibold transition-all leading-tight break-words ${t.completed ? "line-through text-zinc-300 decoration-zinc-300" : "text-zinc-700"
                                        }`}
                                >
                                    {t.title}
                                </span>

                                {/* Delete Button: Visible on mobile, hover-enhanced on desktop */}
                                <button
                                    onClick={() => deleteTask(t._id)}
                                    className="sm:opacity-0 sm:group-hover:opacity-100 text-zinc-300 hover:text-red-500 p-2.5 rounded-xl hover:bg-red-50 transition-all flex-shrink-0"
                                    aria-label="Delete Task"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </main>

            {/* Floating Plus Button (Optional mobile pattern, but we have the input at top) */}
            {/* If the list gets long, user might want a way to quickly add at bottom, but top input is standard for simple lists */}
        </div>
    );
}
