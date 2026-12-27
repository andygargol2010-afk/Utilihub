import { makeTool, faq } from "./types";

const tool = makeTool(
  "calculadora-costo-litro-combustible",
  "Fuel Liter Cost Calculator",
  "viajes",
  "calculator",
  "Calculate the total cost of fuel from price per liter and liters.",
  [
    "fuel cost calculator",
    "price per liter calculator",
    "calculadora costo combustible",
    "precio por litro",
  ],
  {
    title: "Fuel Cost per Liter Calculator — Price × Liters | UtiliHub",
    description:
      "Free fuel cost per liter calculator. Enter the price per liter and the liters purchased to get the total fuel cost instantly. Runs in your browser, no signup.",
    summaryEs: "Calcula el costo total de combustible a partir del precio por litro y los litros.",
  },
);
tool.faq.push(
  faq(
    "How is the total fuel cost calculated?",
    "Total cost = price per liter × liters. For example, $1.50 per liter × 40 liters = $60.",
  ),
  faq(
    "What units does it use?",
    "The tool works with any currency and any unit of volume, as long as the price and the quantity use the same unit (for example, price per liter and liters, or price per gallon and gallons).",
  ),
);

export const FUEL_LITER_COST_CALCULATOR_TOOLS = [tool];
