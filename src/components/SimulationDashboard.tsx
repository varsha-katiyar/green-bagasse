import type { SimulationResults } from "@/lib/simulation";
import { Beaker, Flame, Droplets, Package } from "lucide-react";

interface Props {
  results: SimulationResults;
}

const SimulationDashboard = ({ results }: Props) => {
  const productionCards = [
    { label: "Dry Bagasse", value: `${results.dryBagasse.toFixed(2)} t/day`, icon: Flame, sub: "After moisture removal" },
    { label: "Biochar Produced", value: `${results.biocharProduced.toFixed(2)} t/day`, icon: Droplets, sub: "30% pyrolysis yield" },
    { label: "Graphene Oxide", value: `${results.goProduced.toFixed(1)} kg/day`, icon: Beaker, sub: "15% oxidation yield" },
    { label: "Annual GO Output", value: `${(results.goProducedYearly / 1000).toFixed(1)} tons/yr`, icon: Package, sub: `${results.goProducedMonthly.toFixed(0)} kg/month` },
  ];

  return (
    <section className="py-24 bg-surface-elevated">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Production <span className="text-gradient-primary">Simulation</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">Conversion pipeline analysis</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {productionCards.map((card) => (
            <div key={card.label} className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <card.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-bold font-mono text-foreground mb-1">{card.value}</div>
              <div className="text-sm font-semibold text-foreground mb-1">{card.label}</div>
              <div className="text-xs text-muted-foreground">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* Energy info */}
        <div className="max-w-5xl mx-auto mt-8 bg-card rounded-2xl p-6 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Energy Required</div>
              <div className="text-xl font-bold font-mono text-foreground">{results.energyRequired.toLocaleString()} kWh/day</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Energy Cost</div>
              <div className="text-xl font-bold font-mono text-accent">${results.energyCostDaily.toFixed(0)}/day</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Carbon Saved</div>
              <div className="text-xl font-bold font-mono text-primary">{results.carbonSaved.toLocaleString()} tCO₂/yr</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimulationDashboard;
