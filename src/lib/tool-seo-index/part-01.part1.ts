// Part 1 of 3 — entries of TOOL_SEO_OVERRIDES_PART_01, split from part-01.ts on 2026-11-04. Add new entries in the smallest part.
import type { ToolSeoOverride } from "../tool-seo-overrides";
import { TOOL_SEO_OVERRIDES_BASE_A } from "../tool-seo-overrides-base-a";
import { TOOL_SEO_OVERRIDES_BASE_A2 } from "../tool-seo-overrides-base-a2";
import { TOOL_SEO_OVERRIDES_BASE_B } from "../tool-seo-overrides-base-b";
import { TOOL_SEO_OVERRIDES_BLOCK3 } from "../tool-seo-overrides-block3";
import { TOOL_SEO_OVERRIDES_BLOCK4 } from "../tool-seo-overrides-block4";
import { TOOL_SEO_OVERRIDES_GROWTH } from "../tool-seo-overrides-growth";
import { TOOL_SEO_OVERRIDES_GROWTH_A } from "../tool-seo-overrides-growth-a";
import { TOOL_SEO_OVERRIDES_GROWTH_A2 } from "../tool-seo-overrides-growth-a2";
import { TOOL_SEO_OVERRIDES_GROWTH_B1 } from "../tool-seo-overrides-growth-b1";

export const TOOL_SEO_OVERRIDES_PART_01_PART1: Record<string, ToolSeoOverride> = {  ...(TOOL_SEO_OVERRIDES_BASE_A as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_BASE_A2 as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_BASE_B as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_BLOCK3 as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_BLOCK4 as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_GROWTH as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_GROWTH_A as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_GROWTH_A2 as Record<string, ToolSeoOverride>),  ...(TOOL_SEO_OVERRIDES_GROWTH_B1 as Record<string, ToolSeoOverride>),
  "calculadora-ciclos-sueno-90": {
    metaTitle: "Sleep Cycle Calculator — 90-Minute Bedtime & Wake Time | UtiliHub",
    metaTitleEs: "Calculadora de ciclos de sueño de 90 minutos — hora de acostarse | UtiliHub",
    metaDescription:
      "Free sleep cycle calculator. Find the best bedtime or wake-up time using 90-minute sleep cycles, with a 15-minute fall-asleep buffer. Runs in your browser.",
    metaDescriptionEs:
      "Calculadora de ciclos de sueño gratis: calculá a qué hora acostarte o despertarte con ciclos de 90 minutos y margen de 15 para dormirte. Sin registro, en tu navegador.",
    about: [
      "A full sleep cycle lasts about 90 minutes and includes light sleep, deep sleep, and REM. Waking up at the end of a cycle, rather than in the middle of deep sleep, makes you feel more rested.",
      "This calculator works in two directions: given your wake-up time it suggests bedtimes, and given your bedtime it suggests wake-up times. It adds a 15-minute buffer for falling asleep.",
    ],
    aboutEs: [
      "Un ciclo de sueño completo dura unos 90 minutos e incluye sueño ligero, profundo y REM. Despertar al final de un ciclo, y no en pleno sueño profundo, hace que te sientas más descansado.",
      "Esta calculadora funciona en ambas direcciones: dada tu hora de despertar sugiere horas de acostarse, y dada tu hora de acostarte sugiere horas de despertar. Suma 15 minutos de margen para quedarte dormido.",
    ],
    steps: [
      "Choose the mode: you have a wake-up time or you have a bedtime.",
      "Enter that time and how many 90-minute cycles you want (4 to 6 is the usual recommendation).",
      "Read the suggested time; it already includes the 15-minute fall-asleep buffer.",
    ],
    stepsEs: [
      "Elegí el modo: tenés hora de despertar o tenés hora de acostarte.",
      "Ingresá esa hora y cuántos ciclos de 90 minutos querés dormir (4 a 6 es lo habitual).",
      "Leé la hora sugerida; ya incluye los 15 minutos de margen para dormirse.",
    ],
    faq: [
      {
        q: "What is a sleep cycle?",
        a: "A typical sleep cycle lasts about 90 minutes and includes light sleep, deep sleep, and REM. Waking at the end of a cycle feels more refreshed.",
      },
      {
        q: "Why add 15 minutes?",
        a: "Most people take about 15 minutes to fall asleep. The calculator includes this buffer.",
      },
      {
        q: "How many cycles should I sleep?",
        a: "Adults usually do well with 5 to 6 cycles (7.5 to 9 hours in bed). 4 cycles is a short night, not a habit.",
      },
    ],
    faqEs: [
      {
        q: "¿Qué es un ciclo de sueño?",
        a: "Un ciclo típico dura unos 90 minutos e incluye sueño ligero, profundo y REM. Despertar al final de un ciclo se siente más descansado.",
      },
      {
        q: "¿Por qué se suman 15 minutos?",
        a: "La mayoría de la gente tarda unos 15 minutos en quedarse dormida. La calculadora incluye ese margen.",
      },
      {
        q: "¿Cuántos ciclos conviene dormir?",
        a: "En adultos suele funcionar bien dormir 5 o 6 ciclos (7,5 a 9 horas en la cama). 4 ciclos es una noche corta, no un hábito.",
      },
    ],
  },
  "calculadora-cuota-prestamo": {
    metaTitle: "Loan Payment Calculator — Monthly EMI & Interest | UtiliHub",
    metaTitleEs: "Calculadora de cuota de préstamo — cuota mensual e interés | UtiliHub",
    metaDescription:
      "Free loan payment calculator. Enter principal, annual interest rate, and term in months to get the monthly payment (EMI), total interest, and total amount. Runs in your browser.",
    metaDescriptionEs:
      "Calculadora de cuota de préstamo gratis: ingresá capital, tasa de interés anual y plazo en meses para obtener la cuota mensual, el interés total y el monto total. En tu navegador, sin registro.",
    about: [
      "The monthly payment of a fixed-rate loan is calculated with the amortisation formula EMI = P × r × (1+r)^n / ((1+r)^n − 1), where P is the principal, r the monthly rate (annual rate divided by 12 and by 100), and n the number of months.",
      "Besides the monthly payment, the tool reports the total interest paid over the life of the loan and the total amount repaid, so you can compare offers beyond the advertised rate.",
    ],
    aboutEs: [
      "La cuota mensual de un préstamo a tasa fija se calcula con la fórmula de amortización EMI = P × r × (1+r)^n / ((1+r)^n − 1), donde P es el capital, r la tasa mensual (la anual dividida por 12 y por 100) y n la cantidad de meses.",
      "Además de la cuota, la herramienta muestra el interés total pagado durante la vida del préstamo y el monto total a devolver, para comparar ofertas más allá de la tasa publicada.",
    ],
    steps: [
      "Enter the loan principal (the amount you borrow).",
      "Enter the annual interest rate and the term in months.",
      "Read the monthly payment, total interest, and total amount; the calculation runs in your browser.",
    ],
    stepsEs: [
      "Ingresá el capital del préstamo (el monto que pedís).",
      "Ingresá la tasa de interés anual y el plazo en meses.",
      "Leé la cuota mensual, el interés total y el monto total; el cálculo se hace en tu navegador.",
    ],
    faq: [
      {
        q: "How is the monthly payment calculated?",
        a: "With the amortisation formula EMI = P × r × (1+r)^n / ((1+r)^n − 1). Example: $10,000 at 12% annual for 12 months gives a monthly payment of about $888.49.",
      },
      {
        q: "What happens if the rate is 0%?",
        a: "With a 0% rate the formula divides by zero, so the payment is simply the principal divided by the number of months, with no interest.",
      },
      {
        q: "Does it include fees or insurance?",
        a: "No. It models principal and interest only. Origination fees, insurance, or taxes are not included in the calculated payment.",
      },
    ],
    faqEs: [
      {
        q: "¿Cómo se calcula la cuota mensual?",
        a: "Con la fórmula de amortización EMI = P × r × (1+r)^n / ((1+r)^n − 1). Ejemplo: $10.000 al 12% anual a 12 meses da una cuota de unos $888,49.",
      },
      {
        q: "¿Qué pasa si la tasa es 0%?",
        a: "Con tasa 0% la fórmula divide por cero, así que la cuota es simplemente el capital dividido por la cantidad de meses, sin interés.",
      },
      {
        q: "¿Incluye seguros o comisiones?",
        a: "No. Solo calcula capital e interés. Gastos de origen, seguros o impuestos no están incluidos en la cuota calculada.",
      },
    ],
  },,

  "propina": {
    metaTitle: "Tip Calculator — Tip Amount, Total & Split | UtiliHub",
    metaTitleEs: "Calculadora de propinas — cuánto dejar y total por persona | UtiliHub",
    metaDescription:
      "Free tip calculator: enter the bill and the tip percentage to get the tip, the total, and the split per person. Formula and examples, runs in your browser.",
    metaDescriptionEs:
      "Calculadora de propinas gratis: ingresá el monto y el porcentaje para obtener la propina, el total y cuánto paga cada persona. Con fórmula y ejemplos.",
    about: [
      "Tip = bill × percentage ÷ 100, and total = bill + tip. Example: a 45 bill with a 15% tip adds 6.75, for a total of 51.75.",
      "If you split the bill, the tool also divides the total (with tip) by the number of people, so each person pays the same amount.",
    ],
    aboutEs: [
      "Propina = monto × porcentaje ÷ 100, y total = monto + propina. Ejemplo: una cuenta de 45 con 15% de propina suma 6,75, para un total de 51,75.",
      "Si dividís la cuenta, la herramienta también reparte el total (con propina) entre la cantidad de personas, para que cada una pague lo mismo.",
    ],
    steps: [
      "Enter the bill amount before the tip.",
      "Enter the tip percentage (10–20% is the usual range for table service).",
      "Read the tip, the total, and the amount per person if you split the bill.",
    ],
    stepsEs: [
      "Ingresá el monto de la cuenta sin propina.",
      "Ingresá el porcentaje de propina (10–20% es el rango habitual en restaurantes).",
      "Leé la propina, el total y cuánto paga cada persona si dividís la cuenta.",
    ],
    faq: [
      {
        q: "How do I calculate a 15% tip?",
        a: "Multiply the bill by 15 and divide by 100. Example: 45 × 15 ÷ 100 = 6.75, so the total is 51.75.",
      },
      {
        q: "Should the tip be calculated before or after tax?",
        a: "Custom is to tip on the pre-tax amount, but many people simply tip on the final bill for simplicity. Pick one and be consistent.",
      },
      {
        q: "How does the per-person split work?",
        a: "The total (bill + tip) is divided evenly by the number of people. Example: 51.75 among 3 people is 17.25 each.",
      },
    ],
    faqEs: [
      {
        q: "¿Cómo se calcula una propina del 15%?",
        a: "Multiplicá la cuenta por 15 y dividí por 100. Ejemplo: 45 × 15 ÷ 100 = 6,75, así que el total es 51,75.",
      },
      {
        q: "¿La propina se calcula antes o después de los impuestos?",
        a: "Lo habitual es calcularla sobre el monto sin impuestos, aunque mucha gente la calcula sobre el total final por simplicidad. Elegí un criterio y sé consistente.",
      },
      {
        q: "¿Cómo funciona la división por persona?",
        a: "El total (cuenta + propina) se reparte en partes iguales. Ejemplo: 51,75 entre 3 personas son 17,25 cada una.",
      },
    ],
  },

  "calculadora-interes-compuesto": {
    metaTitle: "Compound Interest Calculator — A = P(1+r/n)^nt | UtiliHub",
    metaTitleEs: "Calculadora de interés compuesto — fórmula y evolución del capital | UtiliHub",
    metaDescription:
      "Free compound interest calculator: principal, annual rate, time and compounding frequency give you the final amount and interest earned. Formula and example included.",
    metaDescriptionEs:
      "Calculadora de interés compuesto gratis: ingresá capital, tasa anual, plazo y frecuencia de capitalización para obtener el monto final y el interés generado. Con fórmula y ejemplo.",
    about: [
      "Compound interest uses the formula A = P × (1 + r/n)^(n×t), where P is the principal, r the annual rate (as a decimal), n the compounding frequency per year, and t the time in years. The interest earned is A − P.",
      "Example: $1,000 at 8% annual, compounded monthly, for 5 years gives A = 1000 × (1 + 0.08/12)^60 ≈ $1,489.85, so the interest earned is about $489.85.",
    ],
    aboutEs: [
      "El interés compuesto usa la fórmula A = P × (1 + r/n)^(n×t), donde P es el capital inicial, r la tasa anual (en decimal), n la cantidad de capitalizaciones por año y t el plazo en años. El interés generado es A − P.",
      "Ejemplo: $1.000 al 8% anual capitalizado mensualmente durante 5 años da A = 1000 × (1 + 0,08/12)^60 ≈ $1.489,85, es decir, unos $489,85 de interés generado.",
    ],
    steps: [
      "Enter the initial principal and the annual interest rate.",
      "Enter the time in years and how often interest is compounded (monthly, quarterly, or annually).",
      "Read the final amount and the interest earned; the calculation runs in your browser.",
    ],
    stepsEs: [
      "Ingresá el capital inicial y la tasa de interés anual.",
      "Ingresá el plazo en años y la frecuencia de capitalización (mensual, trimestral o anual).",
      "Leé el monto final y el interés generado; el cálculo se hace en tu navegador.",
    ],
    faq: [
      {
        q: "What is the compound interest formula?",
        a: "A = P × (1 + r/n)^(n×t). Example: $1,000 at 8% annual compounded monthly for 5 years grows to about $1,489.85.",
      },
      {
        q: "What is the difference between simple and compound interest?",
        a: "Simple interest is calculated only on the principal ($1,000 at 8% for 5 years is $400). Compound interest also earns interest on accumulated interest, giving about $489.85 in the same example.",
      },
      {
        q: "Does more frequent compounding mean more interest?",
        a: "Yes, but with diminishing returns. At 8% for 5 years, monthly compounding gives about $1,489.85 while annual compounding gives $1,469.33.",
      },
    ],
    faqEs: [
      {
        q: "¿Cuál es la fórmula del interés compuesto?",
        a: "A = P × (1 + r/n)^(n×t). Ejemplo: $1.000 al 8% anual capitalizado mensualmente durante 5 años crece a unos $1.489,85.",
      },
      {
        q: "¿Qué diferencia hay entre interés simple y compuesto?",
        a: "El interés simple se calcula solo sobre el capital inicial ($1.000 al 8% durante 5 años son $400). El compuesto también gana interés sobre los intereses acumulados, unos $489,85 en el mismo ejemplo.",
      },
      {
        q: "¿Capitalizar más veces da más interés?",
        a: "Sí, pero con rendimientos decrecientes. Al 8% durante 5 años, la capitalización mensual da unos $1.489,85 y la anual $1.469,33.",
      },
    ],
  },
};
