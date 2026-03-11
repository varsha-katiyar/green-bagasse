import type { SimulationResults } from "@/lib/simulation";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface Props {
  results: SimulationResults;
}

const FinancialAnalysis = ({ results }: Props) => {
  const revenueVsCost = [
    { name: "Daily", revenue: Math.round(results.dailyRevenue), cost: Math.round(results.dailyOpex) },
    { name: "Monthly", revenue: Math.round(results.monthlyRevenue), cost: Math.round(results.monthlyOpex) },
    { name: "Yearly", revenue: Math.round(results.yearlyRevenue), cost: Math.round(results.yearlyOpex) },
  ];

  const costBreakdown = [
    { name: "Energy", value: Math.round(results.energyCostDaily * 365) },
    { name: "Labor", value: Math.round(results.dailyOpex * 365 - results.energyCostDaily * 365 - results.goProduced * 20 * 365) },
    { name: "Chemicals", value: Math.round(results.goProduced * 20 * 365) },
  ].filter(c => c.value > 0);

  const COLORS = ["hsl(160, 84%, 39%)", "hsl(38, 92%, 50%)", "hsl(220, 60%, 50%)"];

  const formatCurrency = (v: number) => {
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
    if (v >= 1000) return `$${(v / 1000).toFixed(0)}K`;
    return `$${v}`;
  };

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Financial <span className="text-gradient-accent">Analysis</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">Revenue, costs, ROI, and payback projections</p>

        {/* Key financial metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
          {[
            { label: "Annual Revenue", value: formatCurrency(results.yearlyRevenue), accent: true },
            { label: "Annual OPEX", value: formatCurrency(results.yearlyOpex) },
            { label: "ROI", value: `${results.roiPercent.toFixed(1)}%`, accent: true },
            { label: "Payback Period", value: results.paybackYears === Infinity ? "N/A" : `${results.paybackYears.toFixed(1)} yrs` },
          ].map((m) => (
            <div key={m.label} className="bg-card rounded-2xl p-5 border border-border text-center">
              <div className={`text-2xl md:text-3xl font-bold font-mono ${m.accent ? 'text-primary' : 'text-accent'} mb-1`}>
                {m.value}
              </div>
              <div className="text-xs text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-6">Revenue vs Cost</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueVsCost}>
                <XAxis dataKey="name" stroke="hsl(220, 10%, 55%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} tickFormatter={(v) => formatCurrency(v)} />
                <Tooltip
                  contentStyle={{ background: "hsl(220, 18%, 12%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: "12px", color: "hsl(150, 10%, 92%)" }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Bar dataKey="revenue" fill="hsl(160, 84%, 39%)" radius={[6, 6, 0, 0]} name="Revenue" />
                <Bar dataKey="cost" fill="hsl(38, 92%, 50%)" radius={[6, 6, 0, 0]} name="Cost" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-6">Annual Cost Breakdown</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={costBreakdown} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {costBreakdown.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "hsl(220, 18%, 12%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: "12px", color: "hsl(150, 10%, 92%)" }}
                  formatter={(value: number) => formatCurrency(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit highlight */}
        <div className={`max-w-5xl mx-auto mt-8 rounded-2xl p-6 border text-center ${results.yearlyProfit > 0 ? 'border-primary/30 bg-primary/5' : 'border-destructive/30 bg-destructive/5'}`}>
          <div className="text-sm text-muted-foreground mb-1">Annual Net Profit</div>
          <div className={`text-3xl md:text-4xl font-bold font-mono ${results.yearlyProfit > 0 ? 'text-primary' : 'text-destructive'}`}>
            {formatCurrency(results.yearlyProfit)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialAnalysis;
