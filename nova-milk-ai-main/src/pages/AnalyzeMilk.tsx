import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, Thermometer, Wind, Hash } from "lucide-react";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";
import AnimatedBackground from "@/components/AnimatedBackground";
import { useNavigate } from "react-router-dom";

const AnalyzeMilk = () => {
  const [oxygen, setOxygen] = useState(6);
  const [temperature, setTemperature] = useState(4);
  const [sampleId, setSampleId] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  /*const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setTimeout(() => {
      navigate("/dashboard");
    }, 2500);
  };*/
  const handleAnalyze = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsAnalyzing(true);

  try {
    const response = await fetch("http://127.0.0.1:8000/analyze-milk", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        oxygen: oxygen,
        temperature: temperature,
        sample_id: sampleId || null,
      }),
    });

    const result = await response.json();

    // store result and navigate
    navigate("/dashboard", { state: result });

  } catch (error) {
    console.error("Backend error:", error);
  } finally {
    setIsAnalyzing(false);
  }
};


  return (
    <div className="min-h-screen gradient-bg relative">
      <AnimatedBackground />
      <Navbar />
      <ChatBot />

      <div className="pt-28 pb-16 px-6 relative z-10">
        <div className="container mx-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-display text-3xl font-bold text-gradient mb-2">Analyze Milk Sample</h1>
            <p className="text-muted-foreground">Enter sensor readings for AI-powered quality analysis</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-strong p-8 rounded-2xl neon-glow-cyan"
          >
            <form onSubmit={handleAnalyze} className="space-y-6">
              {/* Oxygen */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                  <Wind className="w-4 h-4 text-primary" /> Oxygen Level (mg/L)
                </label>
                <input
                  type="range"
                  min={0}
                  max={14}
                  step={0.1}
                  value={oxygen}
                  onChange={(e) => setOxygen(parseFloat(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>0</span>
                  <span className="text-primary font-bold text-base">{oxygen.toFixed(1)}</span>
                  <span>14</span>
                </div>
              </div>

              {/* Temperature */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                  <Thermometer className="w-4 h-4 text-secondary" /> Temperature (°C)
                </label>
                <input
                  type="range"
                  min={-5}
                  max={50}
                  step={0.5}
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-secondary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>-5</span>
                  <span className="text-secondary font-bold text-base">{temperature.toFixed(1)}</span>
                  <span>50</span>
                </div>
              </div>

              {/* Sample ID */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                  <Hash className="w-4 h-4 text-neon-blue" /> Sample ID (optional)
                </label>
                <input
                  value={sampleId}
                  onChange={(e) => setSampleId(e.target.value)}
                  placeholder="e.g. SMPL-2026-001"
                  className="w-full bg-muted border border-glass-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground input-neon transition-all duration-300"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isAnalyzing}
                className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm animate-gradient disabled:opacity-70"
              >
                <FlaskConical className="inline w-4 h-4 mr-2" />
                {isAnalyzing ? "" : "Analyze Milk"}
              </motion.button>
            </form>

            <AnimatePresence>
              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0 }}
                  className="mt-6 text-center"
                >
                  <div className="font-display text-sm text-primary animate-pulse">
                    ⚡ AI analyzing microbial activity…
                  </div>
                  <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.2, ease: "easeInOut" }}
                      className="h-full gradient-primary rounded-full"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalyzeMilk;
