import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FlaskConical, Users, Zap, Shield, Brain, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-milk.jpg";
import milkSource from "@/assets/milk-source.jpg";
import milkQuality from "@/assets/milk-quality.jpg";
import milkAi from "@/assets/milk-ai.jpg";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";

const imageCards = [
  { src: milkSource, caption: "Freshness begins at the source", alt: "Dairy farm milk collection" },
  { src: milkQuality, caption: "Milk quality defines consumer safety", alt: "Fresh pure milk being poured" },
  { src: milkAi, caption: "AI‑verified dairy intelligence", alt: "AI laboratory analyzing dairy" },
];

const features = [
  { icon: Brain, title: "AI-Powered Analysis", desc: "Deep learning models detect microbial activity in real-time" },
  { icon: Zap, title: "Instant Results", desc: "Get quality predictions in under 3 seconds" },
  { icon: Shield, title: "99.7% Accuracy", desc: "Validated against lab-grade testing standards" },
  { icon: BarChart3, title: "Vendor Intelligence", desc: "Track and compare supplier quality scores" },
];

const Index = () => {
  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <AnimatedBackground />
      <Navbar />
      <ChatBot />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 z-10"
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-gradient">AI‑Powered</span>
              <br />
              <span className="text-foreground">Smart Milk Quality</span>
              <br />
              <span className="text-foreground">Monitoring</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-lg">
              Real‑time milk safety using AI, sensors, and dairy intelligence. Protect consumers with predictive spoilage detection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/analyze">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm neon-glow-cyan animate-gradient"
                >
                  <FlaskConical className="inline w-4 h-4 mr-2" />
                  Analyze Milk Quality
                </motion.button>
              </Link>
              <Link to="/vendors">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3 rounded-xl border border-secondary text-secondary font-semibold text-sm hover:bg-secondary/10 transition-colors neon-glow-purple"
                >
                  <Users className="inline w-4 h-4 mr-2" />
                  View Vendor Insights
                </motion.button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 z-10"
          >
            <div className="relative group">
              <div className="absolute -inset-1 gradient-primary rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              <img
                src={heroImage}
                alt="AI Milk Quality Analysis"
                className="relative rounded-2xl w-full object-cover shadow-2xl group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Milk Image Cards */}
      <section className="py-16 px-6 relative z-10">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl md:text-3xl font-bold text-center mb-10 text-gradient"
          >
            Dairy Intelligence at Every Step
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {imageCards.map((card, i) => (
              <motion.div
                key={card.caption}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass rounded-xl overflow-hidden group cursor-default"
              >
                <div className="overflow-hidden">
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5 transition-shadow duration-300 group-hover:shadow-[0_0_20px_hsla(195,100%,50%,0.15)]">
                  <p className="font-display text-sm font-semibold text-foreground">{card.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 relative z-10">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl md:text-3xl font-bold text-center mb-12 text-gradient"
          >
            Powered by Next-Gen AI
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-xl hover-lift cursor-default"
              >
                <f.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-display text-base font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
