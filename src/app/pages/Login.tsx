import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Phone, ArrowRight, ShieldCheck, Activity } from "lucide-react";
import { toast } from "sonner";

export function Login() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const navigate = useNavigate();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }
    setStep("otp");
    toast.success("OTP sent to your phone number");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.some(digit => !digit)) {
      toast.error("Please enter all 4 digits");
      return;
    }
    
    // Simulate successful login
    const user = {
      name: "Kumar Raj",
      phone: `+91 ${phone}`,
      programs: ["Metabolic Reset", "Ayurvedic Detox"],
    };
    localStorage.setItem("health_app_user", JSON.stringify(user));
    toast.success("Verified successfully!");
    navigate("/");
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-b-[3rem]" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 mb-4 shadow-xl">
          <Activity className="text-white w-10 h-10" />
        </div>
        <h1 className="text-white text-2xl font-bold tracking-tight">MEN5ON5</h1>
        <p className="text-blue-100 text-sm opacity-80">Your Personal Health Partner</p>
      </div>

      <div className="mt-72 px-8 flex-1">
        <AnimatePresence mode="wait">
          {step === "phone" ? (
            <motion.div
              key="phone-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-800">Welcome!</h2>
                <p className="text-slate-500">Log in with your phone number to access your health programs.</p>
              </div>

              <form onSubmit={handlePhoneSubmit} className="space-y-6">
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                    <Phone size={20} />
                  </div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 transition-all font-medium"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-transform active:scale-98"
                >
                  Get OTP <ArrowRight size={20} />
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="otp-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <button 
                  onClick={() => setStep("phone")}
                  className="text-sm font-medium text-blue-600 mb-2 block"
                >
                  ← Edit Number
                </button>
                <h2 className="text-2xl font-bold text-slate-800">Verify Code</h2>
                <p className="text-slate-500">Enter the 4-digit code sent to +91 {phone}</p>
              </div>

              <div className="flex justify-between gap-4 py-4">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-16 h-16 text-center text-2xl font-bold bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
                  />
                ))}
              </div>

              <button
                onClick={handleVerify}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-transform active:scale-98"
              >
                Verify & Login <ShieldCheck size={20} />
              </button>

              <p className="text-center text-sm text-slate-500">
                Didn't receive code? <button className="text-blue-600 font-semibold">Resend OTP</button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="p-8 text-center">
        <p className="text-xs text-slate-400">By continuing, you agree to our Terms & Privacy Policy</p>
      </div>
    </div>
  );
}