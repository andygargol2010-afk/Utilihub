import { makeTool, faq } from "./types";

/** Gap: oven C/F tools convert temperature only. This maps oven time and temperature to an air-fryer setting, and back. */
const tool = makeTool(
  "conversor-freidora-aire",
  "Air fryer conversion calculator",
  "cocina",
  "formula",
  "Convert oven temperature and time to an air fryer setting, or the other way around, with food presets.",
  [
    "air fryer conversion",
    "oven to air fryer",
    "air fryer time and temperature",
    "air fryer conversion chart",
    "conversor freidora de aire",
    "horno a freidora de aire",
    "tiempo freidora de aire",
    "temperatura freidora de aire",
  ],
  {
    mode: "airfryer-calculator",
    title: "Oven to Air Fryer Conversion Calculator — Time & Temp | UtiliHub",
    description:
      "Convert oven temperature and time to an air fryer setting, or reverse it. Food presets, °C/°F, and a check-early window. Free in the browser.",
    summaryEs:
      "Convierte temperatura y tiempo de horno a freidora de aire (y al revés) con presets de alimentos.",
  },
);
tool.faq.push(
  faq(
    "What is the rule to convert oven to air fryer?",
    "Lower the oven temperature by about 20 °C (36 °F) and reduce the cooking time by roughly 20–25%. Always check a few minutes early the first time.",
  ),
  faq(
    "Does the conversion work in both directions?",
    "Yes. Enter an air fryer setting to get the equivalent oven temperature and longer cooking time using the same rule in reverse.",
  ),
);

export const AIRFRYER_CALCULATOR_TOOLS = [tool];
