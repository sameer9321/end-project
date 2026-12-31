import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, LayoutDashboard, Calendar, Store, Users, MessageSquare, Map } from "lucide-react";

const navConfig = {
  admin: [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Manage Expos", path: "/admin/expos", icon: Map },
    { label: "Exhibitors", path: "/admin/exhibitors", icon: Store },
    { label: "Schedules", path: "/admin/schedule", icon: Calendar },
  ],
  exhibitor: [
    { label: "Overview", path: "/exhibitor", icon: LayoutDashboard },
    { label: "Company Profile", path: "/exhibitor/profile", icon: Store },
    { label: "Booth Selection", path: "/exhibitor/booths", icon: Map },
    { label: "Messages", path: "/exhibitor/messages", icon: MessageSquare },
  ],
  attendee: [
    { label: "Explore Expos", path: "/attendee", icon: LayoutDashboard },
    { label: "Exhibitors", path: "/attendee/exhibitors", icon: Users },
    { label: "My Schedule", path: "/attendee/schedule", icon: Calendar },
  ],
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const links = navConfig[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col justify-between p-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 mb-6 px-2">EventSphere</h1>
          <nav className="space-y-1">
            {links.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <Button variant="outline" className="w-full justify-start gap-2" onClick={handleLogout}>
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <span className="text-sm font-medium capitalize text-slate-500">
            {user?.role} Portal
          </span>
          <div className="text-sm font-medium text-slate-800">{user?.name}</div>
        </header>
        <div className="p-6 flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
