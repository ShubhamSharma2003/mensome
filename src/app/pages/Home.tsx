import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  Calendar, 
  Clock, 
  Activity, 
  Stethoscope, 
  Utensils, 
  Brain, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  BarChart3,
  TrendingUp,
  ChevronLeft,
  X
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { toast } from "sonner";
import { Questionnaire } from "../components/Questionnaire";

const HEALTH_DATA = [
  { name: 'Initial', score: 65 },
  { name: 'Week 1', score: 68 },
  { name: 'Week 2', score: 70 },
  { name: 'Week 3', score: 72 },
  { name: 'Week 4', score: 75 },
];

interface PlanItem {
  id: string;
  name: string;
  type?: "Allopathy" | "Ayurveda" | "Unani" | "Neurosis";
  dosage?: string;
  time?: string;
  isCompleted?: boolean;
}

interface Program {
  id: string;
  name: string;
  weeks: number;
  currentWeek: number;
  progress: number;
  doses: PlanItem[];
  diet: string[];
  lifestyle: string[];
  startingData: { weight: string; bmi: string; healthScore: number };
}

const MOCK_PROGRAMS: Program[] = [
  {
    id: "p1",
    name: "Speed",
    weeks: 12,
    currentWeek: 4,
    progress: 33,
    startingData: { weight: "82kg", bmi: "26.5", healthScore: 65 },
    doses: [
      { id: "d1", name: "Glucoblock-X", type: "Allopathy", dosage: "500mg", time: "Before breakfast", isCompleted: true },
      { id: "d2", name: "Triphala Churna", type: "Ayurveda", dosage: "1 tsp", time: "Before sleep", isCompleted: false },
      { id: "d3", name: "Khabs-ul-Hadid", type: "Unani", dosage: "1 tablet", time: "After lunch", isCompleted: true },
      { id: "d4", name: "Neuro-Support", type: "Neurosis", dosage: "1 cap", time: "Morning", isCompleted: false },
    ],
    diet: [
      "Intermittent Fasting (16:8)",
      "High Protein, Low Carb breakfast",
      "Avoid processed sugars and seed oils",
      "Hydrate with 3L water daily"
    ],
    lifestyle: [
      "30 mins brisk walking daily",
      "Sleep by 10:30 PM",
      "10 mins morning meditation"
    ]
  },
  {
    id: "p2",
    name: "Marathon",
    weeks: 6,
    currentWeek: 2,
    progress: 33,
    startingData: { weight: "68kg", bmi: "24.1", healthScore: 72 },
    doses: [
      { id: "d5", name: "Thyro-Care", type: "Allopathy", dosage: "25mcg", time: "Empty stomach", isCompleted: true },
      { id: "d6", name: "Ashwagandha", type: "Ayurveda", dosage: "500mg", time: "Morning", isCompleted: true },
    ],
    diet: [
      "Gluten-free diet focus",
      "Seeds cycling (Flax & Pumpkin)",
      "Dark leafy greens twice a day"
    ],
    lifestyle: [
      "Yoga: Sun Salutations (5 rounds)",
      "Reduce screen time after 8 PM",
      "Sunlight exposure: 15 mins daily"
    ]
  },
  {
    id: "p3",
    name: "Passion",
    weeks: 8,
    currentWeek: 3,
    progress: 37,
    startingData: { weight: "75kg", bmi: "25.2", healthScore: 68 },
    doses: [
      { id: "d7", name: "Vita-Boost", type: "Allopathy", dosage: "1 tablet", time: "After breakfast", isCompleted: true },
      { id: "d8", name: "Brahmi Capsules", type: "Ayurveda", dosage: "500mg", time: "Evening", isCompleted: false },
    ],
    diet: [
      "Mediterranean diet plan",
      "Omega-3 rich foods daily",
      "Antioxidant-rich berries"
    ],
    lifestyle: [
      "Strength training 3x/week",
      "Mindfulness practice 15 mins",
      "Cold shower therapy"
    ]
  }
];

export function Home() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);

  const handleProgramClick = (program: Program) => {
    setSelectedProgram(program);
  };

  const submitQuestionnaire = (answers: Record<string, any>) => {
    console.log("Questionnaire answers:", answers);
    toast.success("Questionnaire submitted! Your progress has been updated.");
    setShowQuestionnaire(false);
  };

  return (
    <div className="p-6 space-y-8">
      {/* Progress Overview Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Your Journey</h2>
          <span className="text-xs text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded-full flex items-center gap-1">
            <BarChart3 size={12} /> Live Tracking
          </span>
        </div>
        
        <div className="bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-3xl p-5 shadow-sm">
          <div className="h-48 w-full mb-6">
            <p className="text-xs font-bold text-slate-800 mb-4 flex items-center gap-2">
              <TrendingUp size={14} className="text-green-500" /> Progress Synopsis
            </p>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={HEALTH_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94A3B8' }} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#2563EB" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#fff' }} 
                  activeDot={{ r: 6 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1">Weight</p>
              <p className="text-sm font-bold text-slate-900">{MOCK_PROGRAMS[0].startingData.weight}</p>
              <span className="text-[10px] text-green-500 font-medium">-1.2kg loss</span>
            </div>
            <div className="text-center p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1">BMI</p>
              <p className="text-sm font-bold text-slate-900">{MOCK_PROGRAMS[0].startingData.bmi}</p>
              <span className="text-[10px] text-blue-500 font-medium">Healthy Range</span>
            </div>
            <div className="text-center p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1">Health Score</p>
              <p className="text-sm font-bold text-slate-900">{MOCK_PROGRAMS[0].startingData.healthScore}</p>
              <span className="text-[10px] text-amber-500 font-medium">+5 improvement</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-700">Weekly Goal Progress</span>
              <span className="text-blue-600 font-bold">Week 4 / 12</span>
            </div>
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "33%" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.3)]"
              />
            </div>
            <button 
              onClick={() => setShowQuestionnaire(true)}
              className="w-full mt-2 py-3 bg-blue-50 text-blue-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors"
            >
              <HelpCircle size={14} /> Finish Week 4 Questionnaire
            </button>
          </div>
        </div>
      </section>

      {/* Programs List Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800">Active Programs</h2>
        <div className="space-y-4">
          {MOCK_PROGRAMS.map((program) => (
            <motion.div
              key={program.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleProgramClick(program)}
              className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Activity size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{program.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar size={12} /> {program.weeks} weeks
                    </span>
                    <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                      <CheckCircle2 size={12} /> {program.progress}% done
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-blue-600 transition-colors" size={20} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end justify-center">
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            className="w-full max-w-md bg-white rounded-t-[3rem] p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-center mb-6">
              <button 
                onClick={() => setSelectedProgram(null)}
                className="w-12 h-1.5 bg-slate-200 rounded-full"
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">{selectedProgram.name}</h2>
              <button 
                onClick={() => setSelectedProgram(null)}
                className="p-2 hover:bg-slate-50 rounded-full"
              >
                <AlertCircle size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="space-y-8 pb-10">
              {/* Doses Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600">
                  <Stethoscope size={20} />
                  <h3 className="font-bold">Doses Plan</h3>
                </div>
                <div className="space-y-3">
                  {selectedProgram.doses.map((dose) => (
                    <div key={dose.id} className="flex items-start gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                      <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${dose.isCompleted ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300'}`}>
                        {dose.isCompleted && <CheckCircle2 size={12} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-slate-800 text-sm">{dose.name}</p>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">{dose.type}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{dose.dosage} • {dose.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diet Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-orange-600">
                  <Utensils size={20} />
                  <h3 className="font-bold">Diet Plan</h3>
                </div>
                <div className="bg-orange-50/50 rounded-3xl p-4 border border-orange-100">
                  <ul className="space-y-3">
                    {selectedProgram.diet.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Lifestyle Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600">
                  <Brain size={20} />
                  <h3 className="font-bold">Lifestyle Plan</h3>
                </div>
                <div className="bg-green-50/50 rounded-3xl p-4 border border-green-100">
                  <ul className="space-y-3">
                    {selectedProgram.lifestyle.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Questionnaire Modal */}
      {showQuestionnaire && (
        <Questionnaire 
          weekNumber={4}
          onClose={() => setShowQuestionnaire(false)}
          onSubmit={submitQuestionnaire}
        />
      )}
    </div>
  );
}