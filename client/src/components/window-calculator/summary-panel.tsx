import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, Copy, Download, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { WindowCalculationInputs, WindowCalculationResults } from "@/lib/window-calculations";
import { formatValue } from "@/lib/unit-conversion";

interface SummaryPanelProps {
  inputs: WindowCalculationInputs | null;
  results: WindowCalculationResults | null;
}

export default function SummaryPanel({ inputs, results }: SummaryPanelProps) {
  const [copiedRecently, setCopiedRecently] = useState(false);
  const { toast } = useToast();

  if (!inputs || !results) {
    return null;
  }

  const formatResultsText = () => {
    return `
Aluminium Window Calculator Results
==================================

Input Specifications:
- Door Count: ${inputs.doorCount}
- Height (H): ${formatValue(inputs.height, results.unit)}
- Width (W): ${formatValue(results.originalWidth, results.unit)}
- Aluminium Type: ${inputs.aluminiumType}
- Lock Type: ${inputs.lockType}
- Unit: ${results.unit}

Final Results:
- Adjusted Height: ${formatValue(results.adjustedHeight, results.unit)}
${results.panels.map((panel, index) => `- Panel ${index + 1} Width: ${formatValue(panel.width, results.unit)}`).join('\n')}

Generated: ${new Date().toLocaleString()}
    `.trim();
  };

  const formatResultsCSV = () => {
    let csv = 'Property,Value\n';
    csv += `Door Count,${inputs.doorCount}\n`;
    csv += `Input Height,${formatValue(inputs.height, results.unit)}\n`;
    csv += `Input Width,${formatValue(results.originalWidth, results.unit)}\n`;
    csv += `Aluminium Type,${inputs.aluminiumType}\n`;
    csv += `Lock Type,${inputs.lockType}\n`;
    csv += `Unit,${results.unit}\n`;
    csv += `Final Height,${formatValue(results.adjustedHeight, results.unit)}\n`;
    results.panels.forEach((panel, index) => {
      csv += `Panel ${index + 1} Width,${formatValue(panel.width, results.unit)}\n`;
    });
    csv += `Generated,${new Date().toISOString()}\n`;
    return csv;
  };

  const handleCopyToClipboard = async () => {
    try {
      const textToCopy = formatResultsText();
      await navigator.clipboard.writeText(textToCopy);
      
      setCopiedRecently(true);
      setTimeout(() => setCopiedRecently(false), 2000);
      
      toast({
        title: "Copied to Clipboard",
        description: "Results have been copied to your clipboard",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy results to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleDownloadCSV = () => {
    try {
      const csvContent = formatResultsCSV();
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `window-calculation-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      toast({
        title: "Download Started",
        description: "CSV file has been downloaded",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download CSV file",
        variant: "destructive",
      });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-card border-border" data-testid="summary-panel">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-card-foreground flex items-center">
                <ClipboardList className="mr-2 text-primary" />
                Summary
              </CardTitle>
              <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded" data-testid="text-timestamp">
                Just now
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Input Summary */}
            <div className="space-y-3">
              <div className="text-sm">
                <span className="text-muted-foreground">Door Count:</span>
                <span className="ml-2 font-medium" data-testid="text-summary-door-count">{inputs.doorCount}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Height (H):</span>
                <span className="ml-2 font-medium" data-testid="text-summary-height">{formatValue(inputs.height, results.unit)}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Width (W):</span>
                <span className="ml-2 font-medium" data-testid="text-summary-width">{formatValue(results.originalWidth, results.unit)}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Unit:</span>
                <span className="ml-2 font-medium" data-testid="text-summary-unit">{results.unit}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Aluminium:</span>
                <span className="ml-2 font-medium" data-testid="text-summary-aluminium">Type {inputs.aluminiumType}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Lock:</span>
                <span className="ml-2 font-medium" data-testid="text-summary-lock">{inputs.lockType}</span>
              </div>
            </div>

            {/* Results */}
            <div>
              <h4 className="font-medium text-card-foreground mb-3">Final Results</h4>
              <div className="p-3 bg-primary/10 rounded border-l-4 border-primary" data-testid="final-results">
                <div className="font-medium text-primary mb-2">
                  Final Height: {formatValue(results.adjustedHeight, results.unit)}
                </div>
                {results.panels.map((panel, index) => (
                  <div key={index} className="text-sm" data-testid={`text-final-panel-${index + 1}`}>
                    Panel {index + 1}: {formatValue(panel.width, results.unit)} width
                  </div>
                ))}
              </div>
            </div>

            {/* Export Actions */}
            <div className="space-y-3">
              <Button
                data-testid="button-copy-clipboard"
                onClick={handleCopyToClipboard}
                variant="secondary"
                className="w-full font-medium transition-all"
                disabled={copiedRecently}
              >
                {copiedRecently ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    <span>Copy to Clipboard</span>
                  </>
                )}
              </Button>
              <Button
                data-testid="button-download-csv"
                onClick={handleDownloadCSV}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium transition-all"
              >
                <Download className="mr-2 h-4 w-4" />
                <span>Download CSV</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
