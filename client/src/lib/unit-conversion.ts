export type MeasurementUnit = "mm" | "cm" | "inches";

export interface UnitConversion {
  from: MeasurementUnit;
  to: MeasurementUnit;
  value: number;
}

// Conversion rates to millimeters (base unit)
const CONVERSION_TO_MM: Record<MeasurementUnit, number> = {
  mm: 1,
  cm: 10,
  inches: 25.4,
};

const UNIT_LABELS: Record<MeasurementUnit, string> = {
  mm: "Millimeters",
  cm: "Centimeters", 
  inches: "Inches",
};

const UNIT_SYMBOLS: Record<MeasurementUnit, string> = {
  mm: "mm",
  cm: "cm",
  inches: "in",
};

export function convertUnit(value: number, from: MeasurementUnit, to: MeasurementUnit): number {
  if (from === to) return value;
  
  // Convert to millimeters first, then to target unit
  const mmValue = value * CONVERSION_TO_MM[from];
  const result = mmValue / CONVERSION_TO_MM[to];
  
  // Round to appropriate precision based on unit
  if (to === "inches") {
    return Math.round(result * 100) / 100; // 2 decimal places for inches
  } else if (to === "cm") {
    return Math.round(result * 10) / 10; // 1 decimal place for cm
  } else {
    return Math.round(result * 10) / 10; // 1 decimal place for mm
  }
}

export function getUnitLabel(unit: MeasurementUnit): string {
  return UNIT_LABELS[unit];
}

export function getUnitSymbol(unit: MeasurementUnit): string {
  return UNIT_SYMBOLS[unit];
}

export function getAllUnits(): MeasurementUnit[] {
  return ["mm", "cm", "inches"];
}

export function formatValue(value: number, unit: MeasurementUnit): string {
  const precision = unit === "inches" ? 2 : 1;
  return `${value.toFixed(precision)}${getUnitSymbol(unit)}`;
}