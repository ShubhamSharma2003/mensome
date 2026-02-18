import { useState } from "react";
import { motion } from "motion/react";
import { 
  User, 
  Bell, 
  Shield, 
  Smartphone, 
  Globe, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  CreditCard,
  Lock,
  Activity,
  Heart
} from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

interface SettingItem {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  type: "toggle" | "link";
  value?: boolean;
}

export function Settings() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(true);
  const [healthSync, setHealthSync] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("health_app_user");
    navigate("/login");
    toast.success("Logged out successfully");
  };

  const sections = [
    {
      title: "Personal",
      items: [
        { id: "profile", icon: User, title: "Profile Information", subtitle: "Update name, phone and photo", type: "link" },
        { id: "billing", icon: CreditCard, title: "Payments & Invoices", subtitle: "Manage your program subscriptions", type: "link" },
      ]
    },
    {
      title: "Preferences",
      items: [
        { 
          id: "notif", 
          icon: Bell, 
          title: "Push Notifications", 
          subtitle: "Dose reminders and community updates", 
          type: "toggle",
          value: notifications,
          onChange: () => setNotifications(!notifications)
        },
        { 
          id: "sync", 
          icon: Activity, 
          title: "Health Data Sync", 
          subtitle: "Connect with Google Fit / Apple Health", 
          type: "toggle",
          value: healthSync,
          onChange: () => setHealthSync(!healthSync)
        },
        { id: "lang", icon: Globe, title: "Language", subtitle: "English (India)", type: "link" },
      ]
    },
    {
      title: "Security",
      items: [
        { 
          id: "bio", 
          icon: Smartphone, 
          title: "Biometric Login", 
          subtitle: "Use FaceID or Fingerprint", 
          type: "toggle",
          value: biometrics,
          onChange: () => setBiometrics(!biometrics)
        },
        { id: "privacy", icon: Shield, title: "Privacy Policy", subtitle: "How we protect your health data", type: "link" },
        { id: "terms", icon: Lock, title: "Terms of Service", subtitle: "User agreement and guidelines", type: "link" },
      ]
    },
    {
      title: "Support",
      items: [
        { id: "help", icon: HelpCircle, title: "Help Center", subtitle: "FAQs and contact support", type: "link" },
        { id: "feedback", icon: Heart, title: "Give Feedback", subtitle: "Help us improve your experience", type: "link" },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24">
      <div className="bg-white p-6 border-b border-slate-100 sticky top-0 z-0">
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-sm text-slate-500">Manage your account and app experience.</p>
      </div>

      <div className="p-4 space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-3">
            <h3 className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{section.title}</h3>
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
              {section.items.map((item, i) => (
                <div 
                  key={item.id}
                  className={`flex items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                    i !== section.items.length - 1 ? "border-b border-slate-50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                      <p className="text-[10px] text-slate-500">{item.subtitle}</p>
                    </div>
                  </div>

                  {item.type === "toggle" ? (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={item.value}
                        onChange={(item as any).onChange}
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                    </label>
                  ) : (
                    <ChevronRight size={18} className="text-slate-300" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <button 
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 font-bold py-4 rounded-3xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
        >
          <LogOut size={18} /> Logout from Account
        </button>

        <div className="text-center pb-10">
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Version 2.4.1 (Stable)</p>
          <p className="text-[10px] text-slate-300 mt-1">© 2026 MEN5ON5. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}