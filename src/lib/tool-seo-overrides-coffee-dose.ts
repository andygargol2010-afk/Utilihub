import type { ToolSeoOverride } from "./tool-seo-overrides";

export const TOOL_SEO_OVERRIDES_COFFEE_DOSE: Record<string, ToolSeoOverride> = {
  "calculadora-dosis-cafe": {
    metaTitle: "Coffee Dose Calculator | Grams per Person | UtiliHub",
    metaTitleEs: "Calculadora de dosis de café | Gramos por persona | UtiliHub",
    metaDescription:
      "Calculate the total coffee dose in grams for any number of people. Standard 15 g per person, adjustable for stronger or milder brews. Free, in the browser.",
    metaDescriptionEs:
      "Calculá la dosis total de café en gramos para cualquier cantidad de personas. 15 g por persona por defecto, ajustable para un café más fuerte o suave. Gratis, en el navegador.",
    about: [
      "Multiply the number of people by the grams of coffee per person and get the total dose in grams. The default ratio is 15 g of coffee per person, the standard strength for a cup or pour-over; lower it for milder coffee or raise it for a stronger brew.",
      "The formula is total grams = people × grams per person. For example, 4 people at 15 g per person need 60 g of ground coffee. Values are limited to 50 people and 100 g per person to keep results realistic.",
      "This tool counts coffee dose only. It does not scale a brew recipe by water; for that, use the coffee ratio calculator, which relates coffee and water in grams or by ratio (1:15, 1:16, and so on). Nothing is uploaded; the calculation runs in the browser.",
    ],
    aboutEs: [
      "Multiplicá la cantidad de personas por los gramos de café por persona y obtené la dosis total en gramos. El ratio por defecto es 15 g de café por persona, la intensidad estándar para una taza o pour-over; bajalo para un café más suave o subilo para uno más fuerte.",
      "La fórmula es gramos totales = personas × gramos por persona. Por ejemplo, 4 personas a 15 g por persona necesitan 60 g de café molido. Los valores se limitan a 50 personas y 100 g por persona para mantener resultados realistas.",
      "Esta tool calcula solo la dosis de café. No escala una receta por agua; para eso usá la calculadora de ratio de café, que relaciona café y agua en gramos o por ratio (1:15, 1:16, etc.). No se sube nada; el cálculo corre en el navegador.",
    ],
    steps: [
      "Enter the number of people (1 to 50).",
      "Enter the grams of coffee per person, or keep the default 15 g.",
      "Read the total dose in grams, shown with one decimal.",
      "Copy the result note or reset the fields for a new calculation.",
    ],
    stepsEs: [
      "Ingresá la cantidad de personas (1 a 50).",
      "Ingresá los gramos de café por persona, o dejá el valor por defecto de 15 g.",
      "Leé la dosis total en gramos, mostrada con un decimal.",
      "Copiá la nota del resultado o reseteá los campos para un nuevo cálculo.",
    ],
    faq: [
      {
        q: "How many grams of coffee per person should I use?",
        a: "The standard ratio is about 15 g of ground coffee per person for a cup or pour-over. Use 12 g for a milder cup or up to 18 g for a stronger one.",
      },
      {
        q: "What formula does the calculator use?",
        a: "Total grams = people × grams per person. Example: 4 people × 15 g = 60 g of coffee.",
      },
      {
        q: "Does the dose change if I brew a full pot instead of cups?",
        a: "The calculation is per person, not per cup size. Multiply the people who will drink coffee by the grams per person; the pot size only matters for the water, which this tool does not calculate.",
      },
      {
        q: "Can I calculate for large groups?",
        a: "Yes, up to 50 people and 100 g per person. For bigger events, split the calculation into groups.",
      },
    ],
    faqEs: [
      {
        q: "¿Cuántos gramos de café por persona debo usar?",
        a: "El ratio estándar es unos 15 g de café molido por persona para una taza o pour-over. Usá 12 g para una taza más suave o hasta 18 g para una más fuerte.",
      },
      {
        q: "¿Qué fórmula usa la calculadora?",
        a: "Gramos totales = personas × gramos por persona. Ejemplo: 4 personas × 15 g = 60 g de café.",
      },
      {
        q: "¿Cambia la dosis si preparo una cafetera entera en lugar de tazas?",
        a: "El cálculo es por persona, no por tamaño de taza. Multiplicá las personas que tomarán café por los gramos por persona; el tamaño de la cafetera solo importa para el agua, que esta tool no calcula.",
      },
      {
        q: "¿Puedo calcular para grupos grandes?",
        a: "Sí, hasta 50 personas y 100 g por persona. Para eventos más grandes, dividí el cálculo en grupos.",
      },
    ],
  },
};
