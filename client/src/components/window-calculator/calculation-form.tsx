import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ListIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { calculateWindow, WindowCalculationInputs, WindowCalculationResults } from "@/lib/window-calculations";
import { getAllUnits, getUnitLabel, convertUnit, type MeasurementUnit } from "@/lib/unit-conversion";

interface CalculationFormProps {
  onCalculationComplete: (
    inputs: WindowCalculationInputs,
    results: WindowCalculationResults,
    steps: string[]
  ) => void;
  calculationSteps: string[];
}

export default function CalculationForm({
  onCalculationComplete,
  calculationSteps,
}: CalculationFormProps) {
  const [doorCount, setDoorCount] = useState<2 | 3 | 4>(2);
  const [height, setHeight] = useState<string>("");
  const [width, setWidth] = useState<string>("");
  const [aluminiumType, setAluminiumType] = useState<"J" | "C">("J");
  const [lockType, setLockType] = useState<"Push" | "Leach">("Push");
  const [unit, setUnit] = useState<MeasurementUnit>("mm");
  const { toast } = useToast();

  const handleDoorCountChange = (count: 2 | 3 | 4) => {
    setDoorCount(count);
    if (count === 3 || count === 4) {
      // Convert standard width (172.3mm) to current unit
      const standardWidthInUnit = convertUnit(172.3, "mm", unit);
      setWidth(standardWidthInUnit.toString());
    } else {
      setWidth("");
    }
  };

  const handleUnitChange = (newUnit: MeasurementUnit) => {
    // Convert existing values to new unit
    if (height) {
      const heightInNewUnit = convertUnit(parseFloat(height), unit, newUnit);
      setHeight(heightInNewUnit.toString());
    }
    if (width && doorCount === 2) {
      const widthInNewUnit = convertUnit(parseFloat(width), unit, newUnit);
      setWidth(widthInNewUnit.toString());
    } else if (doorCount === 3 || doorCount === 4) {
      // Update fixed width for 3-door and 4-door in new unit
      const standardWidthInNewUnit = convertUnit(172.3, "mm", newUnit);
      setWidth(standardWidthInNewUnit.toString());
    }
    setUnit(newUnit);
  };

  const handleCalculate = () => {
    try {
      const heightNum = parseFloat(height);
      let widthNum = null;
      
      if (doorCount === 2) {
        widthNum = parseFloat(width);
      } else {
        // For 3-door and 4-door, use the converted standard width
        widthNum = parseFloat(width);
      }

      if (!heightNum || heightNum <= 0) {
        toast({
          title: "Invalid Input",
          description: "Please enter a valid height value",
          variant: "destructive",
        });
        return;
      }

      if (doorCount === 2 && (!widthNum || widthNum <= 0)) {
        toast({
          title: "Invalid Input",
          description: "Please enter a valid width value for 2-door window",
          variant: "destructive",
        });
        return;
      }

      const inputs: WindowCalculationInputs = {
        doorCount,
        height: heightNum,
        width: doorCount === 2 ? widthNum : null,
        aluminiumType,
        lockType,
        unit,
      };

      const { results, steps } = calculateWindow(inputs);
      onCalculationComplete(inputs, results, steps);

      toast({
        title: "Calculation Complete",
        description: "Window dimensions calculated successfully",
      });
    } catch (error) {
      toast({
        title: "Calculation Error",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-card-foreground">
            Window Specifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Door Count Selector */}
          <div>
            <Label className="text-sm font-medium text-card-foreground mb-3 block">
              Door Count
            </Label>
            <div className="flex gap-2">
              {[2, 3, 4].map((count) => (
                <Button
                  key={count}
                  data-testid={`button-door-count-${count}`}
                  onClick={() => handleDoorCountChange(count as 2 | 3 | 4)}
                  variant={doorCount === count ? "default" : "secondary"}
                  className="flex-1"
                >
                  {count} Door
                </Button>
              ))}
            </div>
          </div>

          {/* Measurement Unit Selector */}
          <div>
            <Label className="text-sm font-medium text-card-foreground mb-3 block">
              Measurement Unit
            </Label>
            <Select value={unit} onValueChange={handleUnitChange}>
              <SelectTrigger data-testid="select-unit" className="bg-input border-border text-foreground">
                <SelectValue placeholder="Select measurement unit" />
              </SelectTrigger>
              <SelectContent>
                {getAllUnits().map((unitOption) => (
                  <SelectItem key={unitOption} value={unitOption}>
                    {getUnitLabel(unitOption)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">
              All calculations will be converted to this unit
            </p>
          </div>

          {/* Height Input */}
          <div>
            <Label htmlFor="height" className="text-sm font-medium text-card-foreground mb-2 block">
              Height (H)
            </Label>
            <Input
              id="height"
              data-testid="input-height"
              type="number"
              placeholder="Enter height value"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="bg-input border-border text-foreground placeholder-muted-foreground"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {doorCount === 2 ? "Editable for 2-door only" : "Required for all door types"}
            </p>
          </div>

          {/* Width Input */}
          <div>
            <Label htmlFor="width" className="text-sm font-medium text-card-foreground mb-2 block">
              Width (W)
            </Label>
            <Input
              id="width"
              data-testid="input-width"
              type="number"
              placeholder={doorCount === 2 ? "Enter width value" : "172.3"}
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              disabled={doorCount !== 2}
              className="bg-input border-border text-foreground placeholder-muted-foreground disabled:opacity-50"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {doorCount === 2 ? "Required for 2-door windows" : "Auto-filled for 3 & 4 door windows"}
            </p>
          </div>

          {/* Aluminium Type Toggle */}
          <div>
            <Label className="text-sm font-medium text-card-foreground mb-3 block">
              Aluminium Type
            </Label>
            <div className="flex bg-muted rounded-md p-1">
              {["J", "C"].map((type) => (
                <Button
                  key={type}
                  data-testid={`button-aluminium-${type}`}
                  onClick={() => setAluminiumType(type as "J" | "C")}
                  variant="ghost"
                  className={`flex-1 rounded-sm transition-all ${
                    aluminiumType === type
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  Type {type}
                </Button>
              ))}
            </div>
          </div>

          {/* Lock Type Toggle */}
          <div>
            <Label className="text-sm font-medium text-card-foreground mb-3 block">
              Lock Type
            </Label>
            <div className="flex bg-muted rounded-md p-1">
              {["Push", "Leach"].map((type) => (
                <Button
                  key={type}
                  data-testid={`button-lock-${type.toLowerCase()}`}
                  onClick={() => setLockType(type as "Push" | "Leach")}
                  variant="ghost"
                  className={`flex-1 rounded-sm transition-all ${
                    lockType === type
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          {/* Calculate Button */}
          <Button
            data-testid="button-calculate"
            onClick={handleCalculate}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            size="lg"
          >
            <Calculator className="mr-2 h-4 w-4" />
            Calculate Window
          </Button>
        </CardContent>
      </Card>

      {/* Calculation Steps */}
      <AnimatePresence>
        {calculationSteps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-card-foreground flex items-center">
                  <ListIcon className="mr-2 text-primary" />
                  Calculation Steps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {calculationSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="calculation-step p-3 bg-muted rounded text-sm border-l-4 border-primary"
                    >
                      <div className="flex items-start gap-2">
                        <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-card-foreground">{step}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
