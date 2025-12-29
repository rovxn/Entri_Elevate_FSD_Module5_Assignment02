import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-zinc-100 p-4 sticky top-0 z-50">
            <div className="max-w-2xl mx-auto flex justify-between items-center">
                <h1 className="text-xl font-black tracking-tighter text-zinc-900 italic">
                    SYNC<span className="text-zinc-300 not-italic">.</span>
                </h1>
                <div className="flex items-center gap-2 sm:gap-4">
                    {token ? (
                        <>
                            <button
                                onClick={logout}
                                className="text-xs font-bold text-zinc-400 hover:text-zinc-900 uppercase tracking-widest px-3 py-2 transition-all"
                            >
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/" className="text-xs font-bold text-zinc-400 hover:text-zinc-900 uppercase tracking-widest px-3 py-2">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-xl transition-all shadow-sm uppercase tracking-widest"
                            >
                                Join
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
