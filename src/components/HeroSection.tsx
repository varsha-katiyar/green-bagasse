import { ArrowDown, Atom, Zap, TrendingUp } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Graphene molecular structure" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-glow bg-glass mb-8">
          <Atom className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-primary">AI-Powered Biomass Conversion Platform</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-[0.95]">
          <span className="text-gradient-primary">BioGraph</span>
          <span className="text-gradient-accent">X</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-4 font-light">
          Transform Sugarcane Bagasse into{" "}
          <span className="text-primary font-semibold">High-Value Graphene Oxide</span>
        </p>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-12">
          Industrial feasibility analysis, financial modeling, and AI-driven recommendations
          for biomass-to-graphene conversion.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12">
          {[
            { icon: Zap, label: "Value Increase", value: "10–50×" },
            { icon: TrendingUp, label: "Global Market Growth", value: "38% CAGR" },
            { icon: Atom, label: "TRL Level", value: "5–6" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 bg-glass rounded-xl px-5 py-3 border-glow">
              <stat.icon className="w-5 h-5 text-primary" />
              <div className="text-left">
                <div className="text-lg font-bold text-foreground font-mono">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#simulator"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all glow-primary"
        >
          Launch Simulator
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
