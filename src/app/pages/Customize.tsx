import { useState } from "react";
import { motion } from "motion/react";
import { 
  Package, 
  ArrowRight, 
  Plus, 
  ChevronRight, 
  Star, 
  Zap, 
  Heart,
  Calendar,
  ShieldCheck,
  TrendingUp,
  ShoppingBag
} from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  category: "Medicine" | "Supplement" | "Device" | "Plan";
  rating: number;
}

const UPSELL_PRODUCTS: Product[] = [
  {
    id: "u1",
    name: "SleepSync Monitor",
    price: "₹10,999",
    description: "Advanced sleep tracking tool integrated with your lifestyle plan.",
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=300&h=300&fit=crop",
    category: "Device",
    rating: 4.8
  },
  {
    id: "u2",
    name: "PureAshwa Gold",
    price: "₹3,750",
    description: "Premium grade KSM-66 Ashwagandha for faster hormonal balance.",
    image: "https://images.unsplash.com/photo-1611073244118-ff93998187ec?w=300&h=300&fit=crop",
    category: "Supplement",
    rating: 4.9
  },
  {
    id: "u3",
    name: "3-Month Plan Extension",
    price: "₹16,499",
    description: "Keep your progress going with extended support and updated doses.",
    image: "https://images.unsplash.com/photo-1505751172107-573220ad4b71?w=300&h=300&fit=crop",
    category: "Plan",
    rating: 5.0
  }
];

export function Customize() {
  const [activeTab, setActiveTab] = useState<"current" | "browse">("current");

  const handlePurchase = (product: Product) => {
    toast.success(`${product.name} has been added to your program!`);
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-24">
      {/* Header Section */}
      <div className="bg-white p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Customize</h2>
          <p className="text-sm text-slate-500">Enhance your program with expert-recommended tools.</p>
        </div>

        <div className="flex p-1 bg-slate-100 rounded-2xl">
          <button 
            onClick={() => setActiveTab("current")}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'current' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
          >
            My Extensions
          </button>
          <button 
            onClick={() => setActiveTab("browse")}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'browse' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
          >
            Store & Add-ons
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {activeTab === "current" ? (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2.5rem] p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <TrendingUp size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Active Plan</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Metabolic Reset</h3>
                <p className="text-blue-100 text-sm mb-6">Ends in 8 weeks. Extend now to lock in current pricing.</p>
                <button className="bg-white text-blue-600 font-bold px-6 py-3 rounded-2xl flex items-center gap-2 text-sm hover:scale-105 transition-transform active:scale-95">
                  Extend Program <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <section className="space-y-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Zap size={18} className="text-amber-500" /> Quick Add-ons
              </h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Add 3 Weeks</h4>
                      <p className="text-xs text-slate-500">Intensive support phase</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-blue-600">₹3,999</span>
                </div>
                <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <ShoppingBag size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Bundle Refill</h4>
                      <p className="text-xs text-slate-500">Next month's doses</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-blue-600">₹9,999</span>
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-8">
            <section className="space-y-4">
              <h3 className="font-bold text-slate-800">Expert Recommendations</h3>
              <div className="grid grid-cols-2 gap-4">
                {UPSELL_PRODUCTS.map((product) => (
                  <motion.div 
                    key={product.id}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col"
                  >
                    <div className="h-32 bg-slate-100 relative">
                      <ImageWithFallback src={product.image} alt={product.name} />
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                        <Star size={10} className="text-amber-500 fill-amber-500" />
                        <span className="text-[10px] font-bold text-slate-700">{product.rating}</span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex-1">
                        <p className="text-[9px] font-bold text-blue-600 uppercase tracking-widest mb-1">{product.category}</p>
                        <h4 className="font-bold text-slate-900 text-sm mb-1 leading-tight">{product.name}</h4>
                        <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{product.description}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-bold text-slate-900">{product.price}</span>
                        <button 
                          onClick={() => handlePurchase(product)}
                          className="w-8 h-8 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 active:scale-90 transition-transform"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Heart size={24} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-blue-900 text-sm">Need a Custom Bundle?</h4>
                <p className="text-xs text-blue-700 mt-0.5">Contact our health advisors to create a plan that fits you.</p>
              </div>
              <ChevronRight className="text-blue-400" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
