import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import { isAdmin } from "../lib/admin-auth";

// Reads the session cookie, so it is rendered per request.
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  return (await isAdmin()) ? <AdminDashboard /> : <AdminLogin />;
}
