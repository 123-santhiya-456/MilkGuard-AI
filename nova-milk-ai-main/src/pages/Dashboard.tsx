
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Clock, Droplets, ShieldCheck, Brain } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";
import AnimatedBackground from "@/components/AnimatedBackground";
const oxygenData = [
  { time: "00:00", value: 6.2 }, { time: "04:00", value: 6.0 },
  { time: "08:00", value: 5.8 }, { time: "12:00", value: 5.5 },
  { time: "16:00", value: 5.9 }, { time: "20:00", value: 6.1 },
  { time: "24:00", value: 6.3 },
];

const qualityDist = [
  { name: "Safe", value: 68 },
  { name: "Moderate", value: 22 },
  { name: "Unsafe", value: 10 },
];
const PIE_COLORS = ["hsl(195,100%,50%)", "hsl(40,90%,55%)", "hsl(0,85%,55%)"];
const spoilageData = [
  { level: "pH Imbalance", risk: 25 },
  { level: "Bacterial", risk: 45 },
  { level: "Temp Breach", risk: 15 },
  { level: "Oxidation", risk: 60 },
];
/*const status = "Safe";
const confidence = 94;
const summaryCards = [
  { label: "Milk Quality", value: status, icon: ShieldCheck, color: "text-primary" },
  { label: "Oxygen Level", value: "6.1 mg/L", icon: Droplets, color: "text-neon-cyan" },
  { label: "AI Confidence", value: `${confidence}%`, icon: Brain, color: "text-secondary" },
  { label: "Last Updated", value: "Just now", icon: Clock, color: "text-neon-blue" },
];*/
const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }),
};

const Dashboard = () => {
           const location = useLocation();
           const data = location.state as any;
      
           const status = data?.milk_quality || "Safe";
           const confidence = data?.confidence_score || 0;

  const summaryCards = [
    { label: "Milk Quality", value: status, icon: ShieldCheck, color: "text-primary" },
    { label: "Oxygen Level", value: `${data?.oxygen_level ?? "--"} mg/L`, icon: Droplets, color: "text-neon-cyan" },
    { label: "AI Confidence", value: `${confidence}%`, icon: Brain, color: "text-secondary" },
    { label: "Last Updated", value: "Just now", icon: Clock, color: "text-neon-blue" },
  ];

return (
  <div className="min-h-screen gradient-bg relative">
    <AnimatedBackground />
    <Navbar />
    <ChatBot />

    <div className="pt-24 pb-16 px-6 relative z-10">
      <div className="container mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-2xl font-bold text-gradient mb-8"
        >
          <Activity className="inline w-6 h-6 mr-2" />
          Analytics Dashboard
        </motion.h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {summaryCards.map((card, i) => (
            <motion.div
              key={card.label}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariant}
              className="glass p-5 rounded-xl hover-lift neon-glow-cyan"
            >
              <div className="flex items-center gap-3">
                <card.icon className={`w-8 h-8 ${card.color}`} />
                <div>
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                  <p className="font-display text-xl font-bold text-foreground">{card.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Line Chart */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Oxygen Level vs Time</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={oxygenData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(222,30%,22%,0.5)" />
                <XAxis dataKey="time" tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(222,40%,10%)", border: "1px solid hsl(222,30%,22%)", borderRadius: 8, color: "hsl(210,40%,92%)" }} />
                <Line type="monotone" dataKey="value" stroke="hsl(195,100%,50%)" strokeWidth={2} dot={{ fill: "hsl(195,100%,50%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Quality Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={qualityDist} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                  {qualityDist.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(222,40%,10%)", border: "1px solid hsl(222,30%,22%)", borderRadius: 8, color: "hsl(210,40%,92%)" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {qualityDist.map((q, i) => (
                <span key={q.name} className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  {q.name}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Bar Chart */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Spoilage Risk Level</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={spoilageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(222,30%,22%,0.5)" />
                <XAxis dataKey="level" tick={{ fill: "hsl(215,20%,55%)", fontSize: 10 }} />
                <YAxis tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(222,40%,10%)", border: "1px solid hsl(222,30%,22%)", borderRadius: 8, color: "hsl(210,40%,92%)" }} />
                <Bar dataKey="risk" fill="hsl(260,80%,60%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Confidence Progress */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="glass p-6 rounded-xl flex flex-col justify-center">
            <h3 className="font-display text-sm font-semibold text-foreground mb-6">AI Confidence Score</h3>
            <div className="relative">
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full gradient-primary rounded-full"
                />
              </div>
              <p className="text-right mt-2 font-display text-2xl font-bold text-primary">{confidence}%</p>
            </div>
            <p className="text-muted-foreground text-sm mt-4">High confidence — The model is very certain about this prediction.</p>
          </motion.div>
        </div>

        {/* AI Insight Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-strong p-6 rounded-xl neon-glow-purple"
        >
          <div className="flex items-start gap-3">
            <Brain className="w-6 h-6 text-secondary mt-0.5 shrink-0" />
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground mb-2">AI Insight</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Based on current sensor data, the milk sample shows <span className="text-primary font-semibold">optimal freshness levels</span>.
                Dissolved oxygen at 6.1 mg/L is within the safe range (5.0–8.0 mg/L). Temperature holding steady at 4°C maintains
                cold-chain integrity. The AI model predicts a shelf life of approximately <span className="text-primary font-semibold">72 hours</span> under current storage conditions.
                No microbial anomalies detected.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);
};

export default Dashboard;
