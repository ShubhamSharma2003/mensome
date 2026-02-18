import { Outlet, NavLink, useNavigate, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { Home, Users, MessageSquare, Settings, User, Bell, LogOut, PackageSearch } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; phone: string } | null>(null);

  const notificationsCount = 2; // Mock count

  useEffect(() => {
    const savedUser = localStorage.getItem("health_app_user");
    if (!savedUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(savedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("health_app_user");
    navigate("/login");
    toast.success("Logged out successfully");
  };

  if (!user) return null;

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] text-slate-900 font-sans max-w-md mx-auto border-x border-slate-200">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 font-medium">Welcome back,</span>
          <h1 className="text-lg font-bold text-slate-900 leading-tight">{user.name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <NavLink 
            to="/notifications" 
            className="relative w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all"
          >
            <Bell size={20} />
            {notificationsCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {notificationsCount}
              </span>
            )}
          </NavLink>
          
          <div className="relative">
            <button 
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className="w-10 h-10 rounded-full border-2 border-slate-100 overflow-hidden bg-slate-50 hover:border-blue-500 transition-colors"
            >
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
                alt="User" 
              />
            </button>

            <AnimatePresence>
              {isSettingsOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-[998]" 
                    onClick={() => setIsSettingsOpen(false)} 
                  />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 z-[999]"
                  >
                    <div className="px-4 py-2 border-b border-slate-50 mb-1">
                      <p className="text-sm font-semibold">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.phone}</p>
                    </div>
                    <button 
                      onClick={() => { navigate("/settings"); setIsSettingsOpen(false); }}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left transition-colors"
                    >
                      <User size={16} /> Profile
                    </button>
                    <button 
                      onClick={() => { navigate("/notifications"); setIsSettingsOpen(false); }}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left transition-colors"
                    >
                      <Bell size={16} /> Notifications
                    </button>
                    <button 
                      onClick={() => { navigate("/settings"); setIsSettingsOpen(false); }}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left transition-colors"
                    >
                      <Settings size={16} /> Settings
                    </button>
                    <div className="my-1 border-t border-slate-50" />
                    <button 
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
        <Outlet />
      </main>

      {/* Footer / Tabs */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-100 flex items-center justify-around py-3 px-4 z-10 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-1 transition-colors ${isActive ? "text-blue-600 font-semibold" : "text-slate-400"}`
          }
        >
          <Home size={22} />
          <span className="text-[10px]">Home</span>
        </NavLink>
        <NavLink 
          to="/community" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-1 transition-colors ${isActive ? "text-blue-600 font-semibold" : "text-slate-400"}`
          }
        >
          <Users size={22} />
          <span className="text-[10px]">Community</span>
        </NavLink>
        <NavLink 
          to="/doctor" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-1 transition-colors ${isActive ? "text-blue-600 font-semibold" : "text-slate-400"}`
          }
        >
          <MessageSquare size={22} />
          <span className="text-[10px]">Doctor</span>
        </NavLink>
        <NavLink 
          to="/customize" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-1 transition-colors ${isActive ? "text-blue-600 font-semibold" : "text-slate-400"}`
          }
        >
          <PackageSearch size={22} />
          <span className="text-[10px]">Customize</span>
        </NavLink>
      </nav>
    </div>
  );
}