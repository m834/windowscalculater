import { convertUnit, formatValue, type MeasurementUnit } from "./unit-conversion";

export interface WindowCalculationInputs {
  doorCount: 2 | 3 | 4;
  height: number;
  width: number | null;
  aluminiumType: "J" | "C";
  lockType: "Push" | "Leach";
  unit: MeasurementUnit;
}

export interface WindowPanel {
  width: number;
}

export interface WindowCalculationResults {
  adjustedHeight: number;
  panels: WindowPanel[];
  doorCount: 2 | 3 | 4;
  originalHeight: number;
  originalWidth: number;
  unit: MeasurementUnit;
}

export function calculateWindow(inputs: WindowCalculationInputs): {
  results: WindowCalculationResults;
  steps: string[];
} {
  const steps: string[] = [];
  
  if (inputs.doorCount === 2) {
    return calculate2Door(inputs, steps);
  } else if (inputs.doorCount === 3) {
    return calculate3Door(inputs, steps);
  } else if (inputs.doorCount === 4) {
    return calculate4Door(inputs, steps);
  }
  
  throw new Error("Invalid door count");
}

function calculate2Door(inputs: WindowCalculationInputs, steps: string[]): {
  results: WindowCalculationResults;
  steps: string[];
} {
  const { height, width, aluminiumType, lockType, unit } = inputs;
  
  if (!width) throw new Error("Width is required for 2-door windows");
  
  // Convert inputs to mm for calculation (standard base unit)
  const heightMm = convertUnit(height, unit, "mm");
  const widthMm = convertUnit(width, unit, "mm");
  
  let adjustedHeight = heightMm;
  let adjustedWidth = widthMm;

  // Height calculation (deductions are in mm)
  const heightDeduction = aluminiumType === "J" ? 6.3 : 4.4;
  adjustedHeight -= heightDeduction;
  steps.push(`Height: ${formatValue(height, unit)} - ${heightDeduction}mm (${aluminiumType} type) = ${formatValue(convertUnit(adjustedHeight, "mm", unit), unit)}`);

  // Width calculation (deductions are in mm)
  const widthDeduction = aluminiumType === "J" ? 17.5 : 15.5;
  adjustedWidth -= widthDeduction;
  steps.push(`Width: ${formatValue(width, unit)} - ${widthDeduction}mm (${aluminiumType} type) = ${formatValue(convertUnit(adjustedWidth, "mm", unit), unit)}`);

  // Divide by 2
  const panelWidth = adjustedWidth / 2;
  steps.push(`Panel width: ${formatValue(convertUnit(adjustedWidth, "mm", unit), unit)} ÷ 2 = ${formatValue(convertUnit(panelWidth, "mm", unit), unit)}`);

  // Add lock value (lock values are in mm)
  const lockValue = lockType === "Push" ? 5.5 : 8.8;
  const finalWidth = panelWidth + lockValue;
  steps.push(`Final width: ${formatValue(convertUnit(panelWidth, "mm", unit), unit)} + ${lockValue}mm (${lockType} lock) = ${formatValue(convertUnit(finalWidth, "mm", unit), unit)}`);

  // Convert results back to user's preferred unit
  return {
    results: {
      adjustedHeight: convertUnit(adjustedHeight, "mm", unit),
      panels: [
        { width: convertUnit(finalWidth, "mm", unit) }, 
        { width: convertUnit(finalWidth, "mm", unit) }
      ],
      doorCount: 2,
      originalHeight: height,
      originalWidth: width,
      unit,
    },
    steps,
  };
}

function calculate3Door(inputs: WindowCalculationInputs, steps: string[]): {
  results: WindowCalculationResults;
  steps: string[];
} {
  const { height, aluminiumType, lockType, unit } = inputs;
  
  // Convert inputs to mm for calculation
  const heightMm = convertUnit(height, unit, "mm");
  let adjustedHeight = heightMm;
  let baseWidth = 172.3; // Standard 3-door width in mm

  // Height calculation (deductions are in mm)
  const heightDeduction = aluminiumType === "J" ? 6.3 : 4.4;
  adjustedHeight -= heightDeduction;
  steps.push(`Height: ${formatValue(height, unit)} - ${heightDeduction}mm (${aluminiumType} type) = ${formatValue(convertUnit(adjustedHeight, "mm", unit), unit)}`);

  // Width calculation (deductions are in mm)
  const widthDeduction = aluminiumType === "J" ? 21.8 : 20.0;
  baseWidth -= widthDeduction;
  steps.push(`Base width: ${formatValue(convertUnit(172.3, "mm", unit), unit)} - ${widthDeduction}mm (${aluminiumType} type) = ${formatValue(convertUnit(baseWidth, "mm", unit), unit)}`);

  // Divide by 2
  const halfWidth = baseWidth / 2;
  steps.push(`Half width: ${formatValue(convertUnit(baseWidth, "mm", unit), unit)} ÷ 2 = ${formatValue(convertUnit(halfWidth, "mm", unit), unit)}`);

  // Create panels (panel adjustments are in mm)
  const panel1 = halfWidth + 7;
  const panel2Base = halfWidth + 14;
  const panel2 = panel2Base / 2; // Divide panel 2 by 2
  
  steps.push(`Panel 1: ${formatValue(convertUnit(halfWidth, "mm", unit), unit)} + 7mm = ${formatValue(convertUnit(panel1, "mm", unit), unit)}`);
  steps.push(`Panel 2 base: ${formatValue(convertUnit(halfWidth, "mm", unit), unit)} + 14mm = ${formatValue(convertUnit(panel2Base, "mm", unit), unit)}`);
  steps.push(`Panel 2 final: ${formatValue(convertUnit(panel2Base, "mm", unit), unit)} ÷ 2 = ${formatValue(convertUnit(panel2, "mm", unit), unit)}`);

  // Add lock value only to panel 2 (lock values are in mm)
  const lockValue = lockType === "Push" ? 5.5 : 8.8;
  const panel2Final = panel2 + lockValue;
  steps.push(`Panel 2 with lock: ${formatValue(convertUnit(panel2, "mm", unit), unit)} + ${lockValue}mm (${lockType} lock) = ${formatValue(convertUnit(panel2Final, "mm", unit), unit)}`);

  // Convert results back to user's preferred unit
  return {
    results: {
      adjustedHeight: convertUnit(adjustedHeight, "mm", unit),
      panels: [
        { width: convertUnit(panel1, "mm", unit) },
        { width: convertUnit(panel2Final, "mm", unit) },
        { width: convertUnit(panel1, "mm", unit) }
      ],
      doorCount: 3,
      originalHeight: height,
      originalWidth: convertUnit(172.3, "mm", unit),
      unit,
    },
    steps,
  };
}

function calculate4Door(inputs: WindowCalculationInputs, steps: string[]): {
  results: WindowCalculationResults;
  steps: string[];
} {
  const { height, aluminiumType, lockType, unit } = inputs;
  
  // Convert inputs to mm for calculation
  const heightMm = convertUnit(height, unit, "mm");
  let adjustedHeight = heightMm;
  let baseWidth = 172.3; // Standard 4-door width in mm

  // Height calculation (deductions are in mm)
  const heightDeduction = aluminiumType === "J" ? 6.3 : 4.4;
  adjustedHeight -= heightDeduction;
  steps.push(`Height: ${formatValue(height, unit)} - ${heightDeduction}mm (${aluminiumType} type) = ${formatValue(convertUnit(adjustedHeight, "mm", unit), unit)}`);

  // Width calculation (deductions are in mm)
  const widthDeduction = aluminiumType === "J" ? 31.3 : 29.3;
  baseWidth -= widthDeduction;
  steps.push(`Base width: ${formatValue(convertUnit(172.3, "mm", unit), unit)} - ${widthDeduction}mm (${aluminiumType} type) = ${formatValue(convertUnit(baseWidth, "mm", unit), unit)}`);

  // Divide by 4
  const panelWidth = baseWidth / 4;
  steps.push(`Panel width: ${formatValue(convertUnit(baseWidth, "mm", unit), unit)} ÷ 4 = ${formatValue(convertUnit(panelWidth, "mm", unit), unit)}`);

  // Add lock value to each panel (lock values are in mm)
  const lockValue = lockType === "Push" ? 5.5 : 8.8;
  const finalWidth = panelWidth + lockValue;
  steps.push(`Final width per panel: ${formatValue(convertUnit(panelWidth, "mm", unit), unit)} + ${lockValue}mm (${lockType} lock) = ${formatValue(convertUnit(finalWidth, "mm", unit), unit)}`);

  // Convert results back to user's preferred unit
  return {
    results: {
      adjustedHeight: convertUnit(adjustedHeight, "mm", unit),
      panels: [
        { width: convertUnit(finalWidth, "mm", unit) },
        { width: convertUnit(finalWidth, "mm", unit) },
        { width: convertUnit(finalWidth, "mm", unit) },
        { width: convertUnit(finalWidth, "mm", unit) }
      ],
      doorCount: 4,
      originalHeight: height,
      originalWidth: convertUnit(172.3, "mm", unit),
      unit,
    },
    steps,
  };
}
