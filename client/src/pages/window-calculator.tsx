import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, AppWindow } from "lucide-react";
import CalculationForm from "@/components/window-calculator/calculation-form";
import WindowDiagram from "@/components/window-calculator/window-diagram";
import SummaryPanel from "@/components/window-calculator/summary-panel";
import { WindowCalculationInputs, WindowCalculationResults } from "@/lib/window-calculations";

export default function WindowCalculator() {
  const [results, setResults] = useState<WindowCalculationResults | null>(null);
  const [inputs, setInputs] = useState<WindowCalculationInputs | null>(null);
  const [calculationSteps, setCalculationSteps] = useState<string[]>([]);

  const handleCalculationComplete = (
    newInputs: WindowCalculationInputs,
    newResults: WindowCalculationResults,
    steps: string[]
  ) => {
    setInputs(newInputs);
    setResults(newResults);
    setCalculationSteps(steps);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 lg:p-8">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Calculator className="text-primary-foreground text-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Aluminium AppWindow Calculator</h1>
            <p className="text-muted-foreground text-sm">Calculate precise window dimensions with real-time visualization</p>
          </div>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-[calc(100vh-180px)]">
        {/* Left Panel - Controls */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="xl:col-span-4 space-y-6"
        >
          <CalculationForm
            onCalculationComplete={handleCalculationComplete}
            calculationSteps={calculationSteps}
          />
        </motion.div>

        {/* Center Panel - AppWindow Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="xl:col-span-5"
        >
          <div className="bg-card border border-border rounded-lg p-6 h-full flex flex-col">
            <h2 className="text-lg font-semibold text-card-foreground mb-6 flex items-center">
              <AppWindow className="mr-2 text-primary" />
              AppWindow Preview
            </h2>
            <WindowDiagram results={results} />
          </div>
        </motion.div>

        {/* Right Panel - Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="xl:col-span-3"
        >
          <SummaryPanel inputs={inputs} results={results} />
        </motion.div>
      </div>
    </div>
  );
}
