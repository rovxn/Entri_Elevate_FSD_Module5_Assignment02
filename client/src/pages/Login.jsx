import { useState } from "react";
import axios from "../api";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Login() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const login = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/auth/login", formData);
            localStorage.setItem("token", res.data.token);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 flex flex-col font-sans">
            <Navbar />
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-[400px]">
                    <div className="mb-10 text-left">
                        <h2 className="text-4xl font-extrabold text-zinc-900 tracking-tighter mb-2">Login</h2>
                        <p className="text-zinc-500 font-medium italic">Welcome back to Sync.</p>
                    </div>

                    {error && (
                        <div className="bg-zinc-900 text-white text-xs font-bold uppercase tracking-widest p-4 rounded-2xl mb-8 animate-in fade-in slide-in-from-top-1">
                            {error}
                        </div>
                    )}

                    <form onSubmit={login} className="space-y-4">
                        <div className="group">
                            <input
                                className="w-full p-5 bg-white border border-zinc-200 rounded-2xl focus:ring-4 focus:ring-zinc-100 focus:border-zinc-300 transition-all outline-none text-zinc-900 placeholder:text-zinc-300 shadow-sm"
                                type="email"
                                placeholder="Email Address"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                        <div className="group">
                            <input
                                className="w-full p-5 bg-white border border-zinc-200 rounded-2xl focus:ring-4 focus:ring-zinc-100 focus:border-zinc-300 transition-all outline-none text-zinc-900 placeholder:text-zinc-300 shadow-sm"
                                type="password"
                                placeholder="Password"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>

                        <button className="w-full bg-zinc-900 text-white p-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs mt-4 hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200 active:scale-[0.98]">
                            Entry
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-zinc-100 text-center">
                        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
                            No account?{" "}
                            <Link to="/register" className="text-zinc-900 hover:underline underline-offset-4">
                                Join Sync
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
