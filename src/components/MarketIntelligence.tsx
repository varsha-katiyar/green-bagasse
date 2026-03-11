import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Battery, Droplets, Cpu, Shield } from "lucide-react";

const demandData = [
  { year: "2020", demand: 120 },
  { year: "2021", demand: 175 },
  { year: "2022", demand: 250 },
  { year: "2023", demand: 380 },
  { year: "2024", demand: 520 },
  { year: "2025", demand: 720 },
  { year: "2026", demand: 980 },
  { year: "2027", demand: 1350 },
  { year: "2028", demand: 1850 },
];

const priceData = [
  { year: "2020", price: 220 },
  { year: "2021", price: 200 },
  { year: "2022", price: 180 },
  { year: "2023", price: 160 },
  { year: "2024", price: 150 },
  { year: "2025", price: 140 },
  { year: "2026", price: 130 },
  { year: "2027", price: 120 },
  { year: "2028", price: 110 },
];

const useCases = [
  { icon: Battery, title: "Energy Storage", desc: "Lithium-ion battery anodes, supercapacitors, fuel cells", share: "35%" },
  { icon: Droplets, title: "Water Treatment", desc: "Heavy metal removal, desalination membranes, purification", share: "25%" },
  { icon: Cpu, title: "Electronics & Sensors", desc: "Flexible displays, biosensors, conductive inks", share: "22%" },
  { icon: Shield, title: "Composites & Coatings", desc: "Anti-corrosion, structural reinforcement, packaging", share: "18%" },
];

const MarketIntelligence = () => {
  return (
    <section className="py-24 bg-surface-elevated">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Market <span className="text-gradient-accent">Intelligence</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Global graphene oxide demand, pricing trends, and industrial applications
        </p>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-2">Global GO Demand</h3>
            <p className="text-xs text-muted-foreground mb-6">Metric Tons — 38% CAGR projected</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={demandData}>
                <defs>
                  <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="hsl(220, 10%, 55%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(220, 18%, 12%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: "12px", color: "hsl(150, 10%, 92%)" }} />
                <Area type="monotone" dataKey="demand" stroke="hsl(160, 84%, 39%)" fill="url(#demandGrad)" strokeWidth={2} name="Demand (MT)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-2">GO Price Trend</h3>
            <p className="text-xs text-muted-foreground mb-6">$/kg — Declining with scale</p>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={priceData}>
                <XAxis dataKey="year" stroke="hsl(220, 10%, 55%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(220, 18%, 12%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: "12px", color: "hsl(150, 10%, 92%)" }} />
                <Line type="monotone" dataKey="price" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ fill: "hsl(38, 92%, 50%)" }} name="Price ($/kg)" />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-[10px] text-muted-foreground mt-3">Reference: Industry Reports 2023–2024</p>
          </div>
        </div>

        {/* Use Cases */}
        <h3 className="text-2xl font-bold text-center mb-8">Industrial Applications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {useCases.map((uc) => (
            <div key={uc.title} className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <uc.icon className="w-5 h-5 text-accent" />
              </div>
              <div className="text-lg font-bold font-mono text-accent mb-1">{uc.share}</div>
              <h4 className="text-sm font-semibold text-foreground mb-2">{uc.title}</h4>
              <p className="text-xs text-muted-foreground">{uc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketIntelligence;
