import { useState } from "react";
import { Factory, Droplets, Zap as ZapIcon, Users, Building2, TrendingUp } from "lucide-react";

export interface SimulationInputs {
  bagasseTons: number;
  moisturePercent: number;
  electricityCost: number;
  laborCost: number;
  plantCapex: number;
  grapheneMarketPrice: number;
}

interface InputModuleProps {
  onSimulate: (inputs: SimulationInputs) => void;
}

const fields: Array<{ key: keyof SimulationInputs; label: string; unit: string; icon: typeof Factory; defaultVal: number; min: number; max: number; step?: number }> = [
  { key: "bagasseTons", label: "Bagasse Input", unit: "tons/day", icon: Factory, defaultVal: 10, min: 1, max: 1000 },
  { key: "moisturePercent", label: "Moisture Content", unit: "%", icon: Droplets, defaultVal: 45, min: 5, max: 80 },
  { key: "electricityCost", label: "Electricity Cost", unit: "$/kWh", icon: ZapIcon, defaultVal: 0.08, min: 0.01, max: 1, step: 0.01 },
  { key: "laborCost", label: "Labor Cost", unit: "$/day", icon: Users, defaultVal: 500, min: 50, max: 10000 },
  { key: "plantCapex", label: "Plant CAPEX", unit: "$ (million)", icon: Building2, defaultVal: 2, min: 0.1, max: 100, step: 0.1 },
  { key: "grapheneMarketPrice", label: "GO Market Price", unit: "$/kg", icon: TrendingUp, defaultVal: 150, min: 50, max: 500 },
];

const InputModule = ({ onSimulate }: InputModuleProps) => {
  const [inputs, setInputs] = useState<SimulationInputs>({
    bagasseTons: 10,
    moisturePercent: 45,
    electricityCost: 0.08,
    laborCost: 500,
    plantCapex: 2,
    grapheneMarketPrice: 150,
  });

  const handleChange = (key: keyof SimulationInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section id="simulator" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Simulation <span className="text-gradient-primary">Parameters</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          Enter your plant parameters to calculate GO production, costs, and ROI
        </p>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {fields.map((f) => (
            <div key={f.key} className="bg-card rounded-xl p-5 border border-border hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <f.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground">{f.label}</label>
                  <span className="text-xs text-muted-foreground ml-2">({f.unit})</span>
                </div>
              </div>
              <input
                type="number"
                value={inputs[f.key]}
                min={f.min}
                max={f.max}
                step={f.step || 1}
                onChange={(e) => handleChange(f.key, parseFloat(e.target.value) || 0)}
                className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground font-mono text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => onSimulate(inputs)}
            className="px-10 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all glow-primary"
          >
            Run Simulation →
          </button>
        </div>
      </div>
    </section>
  );
};

export default InputModule;
