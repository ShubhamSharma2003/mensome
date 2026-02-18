import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Paperclip, 
  User, 
  Stethoscope, 
  Clock, 
  CheckCheck,
  ChevronLeft,
  Mail,
  Search,
  Plus
} from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: string;
  sender: "user" | "doctor";
  text: string;
  time: string;
  status: "sent" | "delivered" | "read";
}

interface Chat {
  id: string;
  doctorName: string;
  specialty: string;
  lastMessage: string;
  time: string;
  messages: Message[];
}

const MOCK_CHATS: Chat[] = [
  {
    id: "1",
    doctorName: "Dr. Arvind Gupta",
    specialty: "Metabolic Specialist",
    lastMessage: "I've reviewed your latest reports. The dosage for Glucoblock-X can be continued as is.",
    time: "10:30 AM",
    messages: [
      { id: "m1", sender: "user", text: "Hello doctor, I'm feeling a bit dizzy after taking the morning doses. Is this normal?", time: "09:00 AM", status: "read" },
      { id: "m2", sender: "doctor", text: "I've reviewed your latest reports. The dosage for Glucoblock-X can be continued as is. The dizziness might be due to low hydration. Please ensure you drink 3-4 liters of water.", time: "10:30 AM", status: "delivered" }
    ]
  },
  {
    id: "2",
    doctorName: "Dr. Priya Sharma",
    specialty: "Ayurvedic Expert",
    lastMessage: "How is your digestion feeling after starting the Triphala?",
    time: "Yesterday",
    messages: [
      { id: "m3", sender: "doctor", text: "How is your digestion feeling after starting the Triphala?", time: "Yesterday", status: "read" }
    ]
  }
];

export function WriteToDoctor() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedChat) {
      scrollToBottom();
    }
  }, [selectedChat]);

  const handleSend = () => {
    if (!newMessage.trim() || !selectedChat) return;
    
    const msg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent"
    };

    const updatedChat = {
      ...selectedChat,
      messages: [...selectedChat.messages, msg],
      lastMessage: newMessage
    };

    setSelectedChat(updatedChat);
    setNewMessage("");
    
    toast.success("Query sent to doctor via email portal");

    // Simulate doctor reply
    setTimeout(() => {
      const reply: Message = {
        id: Math.random().toString(),
        sender: "doctor",
        text: "Thank you for your query. I have received it via the expert portal and will get back to you within 4-6 hours.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "delivered"
      };
      setSelectedChat(prev => prev ? { ...prev, messages: [...prev.messages, reply] } : null);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {!selectedChat ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full"
          >
            <div className="bg-white p-6 pb-4 space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Expert Care</h2>
              <p className="text-sm text-slate-500">Discuss your health concerns with our certified doctors.</p>
              
              <div className="flex items-center gap-3 bg-slate-100 px-4 py-3 rounded-2xl">
                <Search size={18} className="text-slate-400" />
                <input type="text" placeholder="Search experts or queries..." className="bg-transparent border-none outline-none text-sm flex-1" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 pb-24">
              {MOCK_CHATS.map((chat) => (
                <button 
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className="w-full bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4 text-left hover:border-blue-200 transition-all active:scale-98"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <Stethoscope size={28} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-slate-900 truncate">{chat.doctorName}</h3>
                      <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">{chat.time}</span>
                    </div>
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">{chat.specialty}</p>
                    <p className="text-xs text-slate-500 truncate">{chat.lastMessage}</p>
                  </div>
                </button>
              ))}

              <button className="w-full py-4 rounded-[2rem] border-2 border-dashed border-slate-200 text-slate-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-white hover:border-blue-300 hover:text-blue-500 transition-all">
                <Plus size={18} /> New Consultation
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="chat"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex flex-col h-full bg-white absolute inset-0 z-20"
          >
            {/* Chat Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelectedChat(null)} className="p-2 -ml-2 hover:bg-slate-50 rounded-full text-slate-500">
                  <ChevronLeft size={24} />
                </button>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm leading-tight">{selectedChat.doctorName}</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active via Portal</span>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-50 rounded-full text-slate-500">
                <Mail size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex justify-center">
                <span className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1 rounded-full border border-slate-100">
                  Email-Thread Established
                </span>
              </div>
              
              {selectedChat.messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] space-y-1`}>
                    <div className={`px-4 py-3 rounded-3xl text-sm leading-relaxed shadow-sm ${
                      msg.sender === "user" 
                        ? "bg-blue-600 text-white rounded-tr-none" 
                        : "bg-slate-50 text-slate-700 border border-slate-100 rounded-tl-none"
                    }`}>
                      {msg.text}
                    </div>
                    <div className={`flex items-center gap-1.5 text-[10px] font-bold text-slate-400 px-1 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}>
                      {msg.time}
                      {msg.sender === "user" && (
                        <CheckCheck size={12} className={msg.status === 'read' ? 'text-blue-500' : 'text-slate-300'} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-end gap-3 pb-8">
              <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-colors">
                <Paperclip size={20} />
              </button>
              <div className="flex-1 relative">
                <textarea 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your query..."
                  rows={1}
                  className="w-full bg-slate-50 border border-slate-100 rounded-[1.5rem] px-5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all resize-none max-h-32"
                />
              </div>
              <button 
                onClick={handleSend}
                disabled={!newMessage.trim()}
                className="p-3 bg-blue-600 disabled:opacity-50 text-white rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
