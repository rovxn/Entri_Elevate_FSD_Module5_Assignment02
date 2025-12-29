import { useState } from "react";
import axios from "../api";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Register() {
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const register = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/auth/register", formData);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 flex flex-col font-sans">
            <Navbar />
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-[400px]">
                    <div className="mb-10 text-left">
                        <h2 className="text-4xl font-extrabold text-zinc-900 tracking-tighter mb-2">Join</h2>
                        <p className="text-zinc-500 font-medium italic">Start your journey with Sync.</p>
                    </div>

                    {error && (
                        <div className="bg-zinc-900 text-white text-xs font-bold uppercase tracking-widest p-4 rounded-2xl mb-8 animate-in fade-in slide-in-from-top-1">
                            {error}
                        </div>
                    )}

                    <form onSubmit={register} className="space-y-4">
                        <div className="group">
                            <input
                                className="w-full p-5 bg-white border border-zinc-200 rounded-2xl focus:ring-4 focus:ring-zinc-100 focus:border-zinc-300 transition-all outline-none text-zinc-900 placeholder:text-zinc-300 shadow-sm"
                                placeholder="Full Name"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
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
                                placeholder="Create Password"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>

                        <button className="w-full bg-zinc-900 text-white p-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs mt-4 hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200 active:scale-[0.98]">
                            Register
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-zinc-100 text-center">
                        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
                            Already a member?{" "}
                            <Link to="/" className="text-zinc-900 hover:underline underline-offset-4">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
