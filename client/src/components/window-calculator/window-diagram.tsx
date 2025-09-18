import { motion, AnimatePresence } from "framer-motion";
import { WindowCalculationResults } from "@/lib/window-calculations";
import { formatValue } from "@/lib/unit-conversion";
import { AppWindow } from "lucide-react";

interface WindowDiagramProps {
  results: WindowCalculationResults | null;
}

export default function WindowDiagram({ results }: WindowDiagramProps) {
  if (!results) {
    return (
      <div className="flex-1 flex items-center justify-center p-8" data-testid="window-diagram-empty">
        <div className="text-center text-muted-foreground">
          <AppWindow className="mx-auto text-4xl mb-4 opacity-50 h-16 w-16" />
          <p>Select door count and click Calculate to see window preview</p>
        </div>
      </div>
    );
  }

  const maxPanelWidth = Math.max(...results.panels.map(p => p.width));
  
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8" data-testid="window-diagram-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="flex gap-2 items-end">
            <AnimatePresence mode="wait">
              {results.panels.map((panel, index) => {
                const widthPercent = Math.min(Math.max((panel.width / maxPanelWidth) * 80, 40), 120);
                const heightPercent = Math.min(Math.max((results.adjustedHeight / 200) * 100, 80), 200);
                
                return (
                  <motion.div
                    key={`panel-${index}-${results.doorCount}`}
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1,
                      type: "spring",
                      damping: 20,
                      stiffness: 300
                    }}
                    className="window-panel bg-primary/20 border-2 border-primary rounded-sm relative flex items-center justify-center origin-bottom"
                    style={{
                      width: `${widthPercent}px`,
                      height: `${heightPercent + 100}px`,
                      minWidth: '40px',
                      minHeight: '80px',
                    }}
                    data-testid={`window-panel-${index + 1}`}
                  >
                    <div className="text-center">
                      <div className="text-xs font-bold text-primary mb-1">Panel {index + 1}</div>
                      <div className="text-xs text-muted-foreground">{formatValue(panel.width, results.unit)}</div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Dimensions Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-6 p-4 bg-muted rounded-md"
        data-testid="dimensions-display"
      >
        <h4 className="font-medium text-card-foreground mb-2">Final Dimensions</h4>
        <div className="text-sm space-y-1">
          <div className="text-primary font-medium" data-testid="text-final-height">
            Height: {formatValue(results.adjustedHeight, results.unit)}
          </div>
          {results.panels.map((panel, index) => (
            <div key={index} data-testid={`text-panel-width-${index + 1}`}>
              Panel {index + 1} Width: {formatValue(panel.width, results.unit)}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
