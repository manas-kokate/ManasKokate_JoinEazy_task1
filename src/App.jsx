import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const { currentUser, logout } = useAuth();

  if (!currentUser) return <LoginPage />;

  // Temporary header. Real layout comes in commit 6.
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <p>
          Hi, {currentUser.name} ({currentUser.role})
        </p>
        <button onClick={logout} className="rounded bg-slate-800 px-3 py-1 text-white">
          Logout
        </button>
      </div>
      {currentUser.role === "admin" ? <AdminDashboard /> : <StudentDashboard />}
    </div>
  );
}