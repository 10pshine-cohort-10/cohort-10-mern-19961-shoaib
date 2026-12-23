import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, NotebookPen } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import axios from "axios";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setError("");

    try {
      setLoading(true);
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      if (axios.isAxiosError<{ message: string }>(error)) {
        setError(
          error.response?.data?.message || "Logout failed. Please try again.",
        );
      } else {
        setError("Logout failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F7F3]">
      <header className="border-b border-[#E3E5DF] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <NotebookPen size={24} className="text-[#365C49]" />
            <span className="text-xl font-semibold tracking-tight">Notely</span>
          </div>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-[#DADDD7] px-4 py-2 text-sm font-medium text-[#365C49] transition hover:bg-[#F2F4F0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={17} />
            {loading ? "Signing out..." : "Logout"}
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-medium uppercase tracking-wider text-[#547263]">
          Your workspace
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#263B35]">
          Welcome, {user?.user_name || "User"}
        </h1>

        <p className="mt-2 text-sm text-[#777E78]">{user?.email}</p>

        {error && (
          <p role="alert" className="mt-5 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-10 rounded-xl border border-[#E3E5DF] bg-white p-8">
          <h2 className="text-lg font-semibold text-[#263B35]">Your notes</h2>

          <p className="mt-2 text-sm text-[#777E78]">
            Your personal workspace is ready. We'll build your notes
            functionality here next.
          </p>
        </div>
      </section>
    </main>
  );
};

export default DashboardPage;
