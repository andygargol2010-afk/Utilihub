import { makeTool, faq } from "./types";

/** Gap: hidratacion-pan, sal-pan, and levadura-pan are single percentages. This builds a full baker's formula and scales it. */
export const BAKERS_PERCENTAGE_TOOLS = [
  makeTool(
    "calculadora-porcentaje-panadero",
    "Baker's percentage calculator",
    "cocina",
    "formula",
    "Scale bread dough from flour weight or a target dough weight using baker's percentages, including a preferment.",
    [
      "baker's percentage calculator",
      "bread hydration calculator",
      "dough calculator",
      "sourdough starter baker percentage",
      "calculadora porcentaje panadero",
      "hidratacion masa pan",
      "calculadora de masa",
      "formula panadera",
    ],
    {
      mode: "bakers-percentage",
      title: "Baker's Percentage Calculator — Dough Hydration & Scaling | UtiliHub",
      description:
        "Free baker's percentage calculator. Convert baker's percentages to grams of flour, water, salt, yeast and preferment, and scale dough by flour weight or target dough weight.",
    },
  ),
];

BAKERS_PERCENTAGE_TOOLS[0].faq.push(
  faq(
    "What is baker's percentage?",
    "In baker's percentage, flour is always 100% and every other ingredient is expressed as a percentage of the flour weight. For example, 65% hydration with 500 g of flour means 325 g of water.",
  ),
);
BAKERS_PERCENTAGE_TOOLS[0].faq.push(
  faq(
    "How is hydration calculated?",
    "Hydration = water weight / flour weight. A dough with 500 g flour and 325 g water is 65% hydration. Higher hydration gives open, moist crumbs; lower hydration gives denser breads like bagels.",
  ),
);
BAKERS_PERCENTAGE_TOOLS[0].faq.push(
  faq(
    "What units does the calculator use?",
    "All weights are in grams by default; the ratios are unitless, so you can read the results as ounces too as long as you use the same unit everywhere.",
  ),
);
