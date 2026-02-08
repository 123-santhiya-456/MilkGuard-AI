import { motion } from "framer-motion";
import { Crown, Users } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";
import AnimatedBackground from "@/components/AnimatedBackground";

const vendorScores = [
  { vendor: "DairyFresh", score: 96 },
  { vendor: "MilkPure", score: 88 },
  { vendor: "CowBelle", score: 72 },
  { vendor: "FarmGold", score: 91 },
  { vendor: "NaturaLact", score: 64 },
];

const rejectionData = [
  { vendor: "DairyFresh", rate: 2 },
  { vendor: "MilkPure", rate: 8 },
  { vendor: "CowBelle", rate: 18 },
  { vendor: "FarmGold", rate: 5 },
  { vendor: "NaturaLact", rate: 24 },
];

const oxygenByVendor = [
  { subject: "DairyFresh", A: 7.2 },
  { subject: "MilkPure", A: 6.5 },
  { subject: "CowBelle", A: 5.1 },
  { subject: "FarmGold", A: 6.8 },
  { subject: "NaturaLact", A: 4.6 },
];

const weeklyTrend = [
  { day: "Mon", quality: 92 }, { day: "Tue", quality: 89 },
  { day: "Wed", quality: 94 }, { day: "Thu", quality: 87 },
  { day: "Fri", quality: 91 }, { day: "Sat", quality: 95 },
  { day: "Sun", quality: 93 },
];

const vendorTable = [
  { rank: 1, name: "DairyFresh", quality: 96, status: "Best" },
  { rank: 2, name: "FarmGold", quality: 91, status: "Best" },
  { rank: 3, name: "MilkPure", quality: 88, status: "Monitor" },
  { rank: 4, name: "CowBelle", quality: 72, status: "Monitor" },
  { rank: 5, name: "NaturaLact", quality: 64, status: "Risk" },
];

const statusColors: Record<string, string> = {
  Best: "bg-primary/20 text-primary neon-glow-cyan",
  Monitor: "bg-warning/20 text-warning",
  Risk: "bg-destructive/20 text-destructive neon-glow-red",
};

const chartTooltipStyle = {
  background: "hsl(222,40%,10%)",
  border: "1px solid hsl(222,30%,22%)",
  borderRadius: 8,
  color: "hsl(210,40%,92%)",
};

const VendorDetails = () => (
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
          <Users className="inline w-6 h-6 mr-2" />
          Vendor Intelligence
        </motion.h1>

        {/* Vendor Table — TOP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-xl overflow-hidden mb-8"
        >
          <div className="p-6 border-b border-glass-border">
            <h3 className="font-display text-sm font-semibold text-foreground">Vendor Rankings</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-glass-border text-xs text-muted-foreground">
                  <th className="text-left px-6 py-3">Rank</th>
                  <th className="text-left px-6 py-3">Vendor</th>
                  <th className="text-left px-6 py-3">Quality %</th>
                  <th className="text-left px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {vendorTable.map((v) => (
                  <motion.tr
                    key={v.rank}
                    whileHover={{ backgroundColor: "hsla(195,100%,50%,0.04)" }}
                    className="border-b border-glass-border last:border-0 transition-colors"
                  >
                    <td className="px-6 py-4 font-display text-sm text-foreground flex items-center gap-2">
                      {v.rank === 1 && <Crown className="w-4 h-4 text-warning" />}
                      #{v.rank}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground font-medium">{v.name}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{v.quality}%</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColors[v.status]}`}>
                        {v.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Charts — BOTTOM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Quality Score Comparison</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={vendorScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(222,30%,22%,0.5)" />
                <XAxis dataKey="vendor" tick={{ fill: "hsl(215,20%,55%)", fontSize: 10 }} />
                <YAxis tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="score" fill="hsl(195,100%,50%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Rejection Rate by Vendor (%)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={rejectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(222,30%,22%,0.5)" />
                <XAxis dataKey="vendor" tick={{ fill: "hsl(215,20%,55%)", fontSize: 10 }} />
                <YAxis tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="rate" fill="hsl(0,85%,55%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Avg Oxygen Level by Vendor</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={oxygenByVendor} cx="50%" cy="50%" outerRadius={80}>
                <PolarGrid stroke="hsl(222,30%,22%)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(215,20%,55%)", fontSize: 10 }} />
                <PolarRadiusAxis tick={{ fill: "hsl(215,20%,55%)", fontSize: 9 }} />
                <Radar dataKey="A" stroke="hsl(260,80%,60%)" fill="hsl(260,80%,60%)" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass p-6 rounded-xl">
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">Weekly Quality Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(222,30%,22%,0.5)" />
                <XAxis dataKey="day" tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <YAxis domain={[80, 100]} tick={{ fill: "hsl(215,20%,55%)", fontSize: 11 }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line type="monotone" dataKey="quality" stroke="hsl(195,100%,50%)" strokeWidth={2} dot={{ fill: "hsl(195,100%,50%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  </div>
);

export default VendorDetails;
