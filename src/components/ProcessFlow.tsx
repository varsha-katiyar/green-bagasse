import { ArrowRight } from "lucide-react";

const steps = [
  { step: "01", title: "Bagasse Drying", desc: "Remove moisture to <10%", color: "text-primary" },
  { step: "02", title: "Pyrolysis", desc: "Thermal decomposition → Biochar", color: "text-primary" },
  { step: "03", title: "Chemical Oxidation", desc: "Hummers' method → Graphene Oxide", color: "text-accent" },
  { step: "04", title: "Purification & Drying", desc: "Wash, filter, dry → Final GO", color: "text-accent" },
];

const ProcessFlow = () => {
  return (
    <section className="py-24 bg-surface-elevated">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Scientific <span className="text-gradient-primary">Conversion Process</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
          Real industrial steps for converting bagasse to graphene oxide
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <div key={s.step} className="relative flex flex-col items-center">
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all w-full text-center group">
                <div className={`text-4xl font-mono font-bold ${s.color} opacity-30 group-hover:opacity-100 transition-opacity mb-3`}>
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-primary/40 z-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
