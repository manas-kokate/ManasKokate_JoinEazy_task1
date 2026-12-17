import { useAuth } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import LoginPage from "./pages/LoginPage";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const { currentUser } = useAuth();

  if (!currentUser) return <LoginPage />;

  return (
    <Layout>
      {currentUser.role === "admin" ? <AdminDashboard /> : <StudentDashboard />}
    </Layout>
  );
}