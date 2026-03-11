import type { SimulationResults } from "@/lib/simulation";
import { Brain, CheckCircle2, AlertTriangle, XCircle, Lightbulb } from "lucide-react";

interface Props {
  results: SimulationResults;
}

const levelConfig = {
  high: { icon: CheckCircle2, color: "text-primary", border: "border-primary/30", bg: "bg-primary/5", label: "HIGH VIABILITY" },
  moderate: { icon: AlertTriangle, color: "text-accent", border: "border-accent/30", bg: "bg-accent/5", label: "MODERATE VIABILITY" },
  low: { icon: XCircle, color: "text-destructive", border: "border-destructive/30", bg: "bg-destructive/5", label: "LOW VIABILITY" },
};

const AIRecommendation = ({ results }: Props) => {
  const config = levelConfig[results.recommendationLevel];
  const Icon = config.icon;

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          AI <span className="text-gradient-primary">Recommendation</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">Intelligent analysis based on your simulation parameters</p>

        <div className="max-w-3xl mx-auto">
          {/* Main recommendation */}
          <div className={`rounded-2xl p-8 border ${config.border} ${config.bg} mb-8`}>
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-6 h-6 text-primary" />
              <span className={`text-xs font-mono font-bold ${config.color} tracking-widest`}>{config.label}</span>
            </div>
            <div className="flex items-start gap-4">
              <Icon className={`w-8 h-8 ${config.color} flex-shrink-0 mt-1`} />
              <p className="text-lg text-foreground leading-relaxed">{results.recommendation}</p>
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">Strategic Suggestions</h3>
            </div>
            <div className="space-y-3">
              {results.suggestions.map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                  <span className="text-xs font-mono font-bold text-primary mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-sm text-foreground">{s}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Commercial model */}
          <div className="mt-8 bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-semibold mb-4">Revenue Streams</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "SaaS Subscription for Sugar Mills",
                "Consulting & Feasibility Services",
                "Carbon Credit Advisory",
                "Government Sustainability Programs",
              ].map((stream) => (
                <div key={stream} className="flex items-center gap-2 p-3 rounded-xl bg-muted/50">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{stream}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIRecommendation;
