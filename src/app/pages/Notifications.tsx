import { motion } from "motion/react";
import { 
  Bell, 
  CheckCircle2, 
  MessageSquare, 
  Users, 
  Stethoscope, 
  Calendar,
  ChevronRight,
  TrendingUp,
  Clock
} from "lucide-react";

interface Notification {
  id: string;
  type: "program" | "community" | "doctor" | "system";
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  actionLabel?: string;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "program",
    title: "Afternoon Dose Reminder",
    description: "It's time for your Khabs-ul-Hadid (Unani) dose. Remember to take it after lunch.",
    time: "10 mins ago",
    isRead: false,
    actionLabel: "Mark as Taken"
  },
  {
    id: "n2",
    type: "community",
    title: "New Reply in Community",
    description: "Dr. Arvind Gupta replied to your post about cross-reactions.",
    time: "1h ago",
    isRead: false,
    actionLabel: "View Reply"
  },
  {
    id: "n3",
    type: "doctor",
    title: "Message from Dr. Sarah",
    description: "I've reviewed your latest reports. Let's discuss them during our next chat.",
    time: "3h ago",
    isRead: true,
    actionLabel: "Chat Now"
  },
  {
    id: "n4",
    type: "program",
    title: "Week 4 Progress Report",
    description: "Your weekly health synopsis is ready. You've improved your health score by 5 points!",
    time: "Yesterday",
    isRead: true,
    actionLabel: "See Report"
  },
  {
    id: "n5",
    type: "system",
    title: "Plan Extension Offer",
    description: "Get a 15% discount if you extend your Metabolic Reset plan this week.",
    time: "2 days ago",
    isRead: true
  }
];

export function Notifications() {
  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "program": return <Stethoscope size={18} className="text-indigo-600" />;
      case "community": return <Users size={18} className="text-orange-600" />;
      case "doctor": return <MessageSquare size={18} className="text-blue-600" />;
      default: return <Bell size={18} className="text-slate-600" />;
    }
  };

  const getBg = (type: Notification["type"]) => {
    switch (type) {
      case "program": return "bg-indigo-50";
      case "community": return "bg-orange-50";
      case "doctor": return "bg-blue-50";
      default: return "bg-slate-50";
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24">
      <div className="bg-white p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 z-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Notifications</h2>
          <p className="text-sm text-slate-500">Stay updated on your health journey.</p>
        </div>
        <button className="text-blue-600 text-xs font-bold px-3 py-1 bg-blue-50 rounded-full">
          Mark all as read
        </button>
      </div>

      <div className="p-4 space-y-3">
        {NOTIFICATIONS.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`bg-white rounded-[2rem] p-5 border shadow-sm transition-all relative overflow-hidden ${
              notif.isRead ? "border-slate-100 opacity-80" : "border-blue-100 shadow-blue-50"
            }`}
          >
            {!notif.isRead && (
              <div className="absolute top-0 right-0 w-8 h-8 bg-blue-600 rounded-bl-[2rem] flex items-center justify-center p-1 pl-2 pb-2">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            )}
            
            <div className="flex gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${getBg(notif.type)}`}>
                {getIcon(notif.type)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className={`font-bold text-sm ${notif.isRead ? "text-slate-700" : "text-slate-900"}`}>
                    {notif.title}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest flex items-center gap-1">
                    <Clock size={10} /> {notif.time}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {notif.description}
                </p>
                {notif.actionLabel && (
                  <button className="mt-3 text-[10px] font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                    {notif.actionLabel} <ChevronRight size={12} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="px-6 py-10 text-center space-y-2">
        <p className="text-xs text-slate-400 font-medium">You're all caught up!</p>
        <div className="flex justify-center">
          <CheckCircle2 size={24} className="text-slate-200" />
        </div>
      </div>
    </div>
  );
}