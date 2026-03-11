import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProcessFlow from "@/components/ProcessFlow";
import InputModule, { type SimulationInputs } from "@/components/InputModule";
import SimulationDashboard from "@/components/SimulationDashboard";
import FinancialAnalysis from "@/components/FinancialAnalysis";
import MarketIntelligence from "@/components/MarketIntelligence";
import AIRecommendation from "@/components/AIRecommendation";
import Footer from "@/components/Footer";
import { runSimulation, type SimulationResults } from "@/lib/simulation";

const Index = () => {
  const [results, setResults] = useState<SimulationResults | null>(null);

  const handleSimulate = (inputs: SimulationInputs) => {
    const res = runSimulation(inputs);
    setResults(res);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProcessFlow />
      <InputModule onSimulate={handleSimulate} />
      {results && (
        <div id="results">
          <SimulationDashboard results={results} />
          <FinancialAnalysis results={results} />
        </div>
      )}
      <div id="market">
        <MarketIntelligence />
      </div>
      {results && <AIRecommendation results={results} />}
      <Footer />
    </div>
  );
};

export default Index;
