export interface WindowCalculationInputs {
  doorCount: 2 | 3 | 4;
  height: number;
  width: number | null;
  aluminiumType: "J" | "C";
  lockType: "Push" | "Leach";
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
  const { height, width, aluminiumType, lockType } = inputs;
  
  if (!width) throw new Error("Width is required for 2-door windows");
  
  let adjustedHeight = height;
  let adjustedWidth = width;

  // Height calculation
  const heightDeduction = aluminiumType === "J" ? 6.3 : 4.4;
  adjustedHeight -= heightDeduction;
  steps.push(`Height: ${height} - ${heightDeduction} (${aluminiumType} type) = ${adjustedHeight}`);

  // Width calculation
  const widthDeduction = aluminiumType === "J" ? 17.5 : 15.5;
  adjustedWidth -= widthDeduction;
  steps.push(`Width: ${width} - ${widthDeduction} (${aluminiumType} type) = ${adjustedWidth}`);

  // Divide by 2
  const panelWidth = adjustedWidth / 2;
  steps.push(`Panel width: ${adjustedWidth} ÷ 2 = ${panelWidth}`);

  // Add lock value
  const lockValue = lockType === "Push" ? 5.5 : 8.8;
  const finalWidth = panelWidth + lockValue;
  steps.push(`Final width: ${panelWidth} + ${lockValue} (${lockType} lock) = ${finalWidth}`);

  return {
    results: {
      adjustedHeight,
      panels: [{ width: finalWidth }, { width: finalWidth }],
      doorCount: 2,
      originalHeight: height,
      originalWidth: width,
    },
    steps,
  };
}

function calculate3Door(inputs: WindowCalculationInputs, steps: string[]): {
  results: WindowCalculationResults;
  steps: string[];
} {
  const { height, aluminiumType, lockType } = inputs;
  
  let adjustedHeight = height;
  let baseWidth = 172.3;

  // Height calculation
  const heightDeduction = aluminiumType === "J" ? 6.3 : 4.4;
  adjustedHeight -= heightDeduction;
  steps.push(`Height: ${height} - ${heightDeduction} (${aluminiumType} type) = ${adjustedHeight}`);

  // Width calculation
  const widthDeduction = aluminiumType === "J" ? 21.8 : 20.0;
  baseWidth -= widthDeduction;
  steps.push(`Base width: 172.3 - ${widthDeduction} (${aluminiumType} type) = ${baseWidth}`);

  // Divide by 2
  const halfWidth = baseWidth / 2;
  steps.push(`Half width: ${baseWidth} ÷ 2 = ${halfWidth}`);

  // Create panels
  const panel1 = halfWidth + 7;
  const panel2Base = halfWidth + 14;
  const panel2 = panel2Base / 2; // Divide panel 2 by 2
  
  steps.push(`Panel 1: ${halfWidth} + 7 = ${panel1}`);
  steps.push(`Panel 2 base: ${halfWidth} + 14 = ${panel2Base}`);
  steps.push(`Panel 2 final: ${panel2Base} ÷ 2 = ${panel2}`);

  // Add lock value only to panel 2
  const lockValue = lockType === "Push" ? 5.5 : 8.8;
  const panel2Final = panel2 + lockValue;
  steps.push(`Panel 2 with lock: ${panel2} + ${lockValue} (${lockType} lock) = ${panel2Final}`);

  return {
    results: {
      adjustedHeight,
      panels: [
        { width: panel1 },
        { width: panel2Final },
        { width: panel1 }
      ],
      doorCount: 3,
      originalHeight: height,
      originalWidth: 172.3,
    },
    steps,
  };
}

function calculate4Door(inputs: WindowCalculationInputs, steps: string[]): {
  results: WindowCalculationResults;
  steps: string[];
} {
  const { height, aluminiumType, lockType } = inputs;
  
  let adjustedHeight = height;
  let baseWidth = 172.3;

  // Height calculation
  const heightDeduction = aluminiumType === "J" ? 6.3 : 4.4;
  adjustedHeight -= heightDeduction;
  steps.push(`Height: ${height} - ${heightDeduction} (${aluminiumType} type) = ${adjustedHeight}`);

  // Width calculation
  const widthDeduction = aluminiumType === "J" ? 31.3 : 29.3;
  baseWidth -= widthDeduction;
  steps.push(`Base width: 172.3 - ${widthDeduction} (${aluminiumType} type) = ${baseWidth}`);

  // Divide by 4
  const panelWidth = baseWidth / 4;
  steps.push(`Panel width: ${baseWidth} ÷ 4 = ${panelWidth}`);

  // Add lock value to each panel
  const lockValue = lockType === "Push" ? 5.5 : 8.8;
  const finalWidth = panelWidth + lockValue;
  steps.push(`Final width per panel: ${panelWidth} + ${lockValue} (${lockType} lock) = ${finalWidth}`);

  return {
    results: {
      adjustedHeight,
      panels: [
        { width: finalWidth },
        { width: finalWidth },
        { width: finalWidth },
        { width: finalWidth }
      ],
      doorCount: 4,
      originalHeight: height,
      originalWidth: 172.3,
    },
    steps,
  };
}
