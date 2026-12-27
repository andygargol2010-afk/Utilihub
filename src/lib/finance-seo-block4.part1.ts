// Part 1 of 3 — entries of FINANCE_SEO_BLOCK4, split from finance-seo-block4.ts on 2026-11-04. Add new entries in the smallest part.
import type { FinanceSeoBlock4 } from "./finance-seo-block4";

export const FINANCE_SEO_BLOCK4_PART1: Record<string, FinanceSeoBlock4> = {  cagr: {
    metaTitle: "CAGR Calculator — Compound Annual Growth Rate | UtiliHub",
    metaTitleEs: "Calculadora de CAGR gratis | UtiliHub",
    metaDescription:
      "Free CAGR calculator. Measure compound annual growth rate from start value, end value, and years. No signup.",
    metaDescriptionEs:
      "Calculadora de CAGR gratis. Medí la tasa de crecimiento anual compuesto con valor inicial, final y años. Sin registro.",
    intro:
      "CAGR compresses multi-year growth into a single annual rate as if returns compounded smoothly each year.",
    introEs:
      "El CAGR resume el crecimiento de varios años en una sola tasa anual, como si el rendimiento se capitalizara de forma uniforme.",
    about: [
      "Compound annual growth rate (CAGR) answers: if an investment grew from a start value to an end value over N years, what constant annual rate would produce the same result?",
      "The usual formula is (end / start)^(1/N) − 1. It ignores path volatility—useful for comparing funds or projects over different horizons.",
      "CAGR is not a forecast. Past growth need not repeat, and fees or deposits change real results.",
    ],
    aboutEs: [
      "La tasa de crecimiento anual compuesto (CAGR) responde: si una inversión pasó de un valor inicial a uno final en N años, ¿qué tasa anual constante daría el mismo resultado?",
      "La fórmula habitual es (final / inicial)^(1/N) − 1. Ignora la volatilidad del camino: sirve para comparar fondos o proyectos en horizontes distintos.",
      "El CAGR no es un pronóstico. El pasado no se repite solo, y comisiones o aportes cambian el resultado real.",
    ],
    steps: [
      "Enter the starting value.",
      "Enter the ending value.",
      "Enter the number of years.",
      "Read the CAGR as a percentage.",
    ],
    stepsEs: [
      "Ingresá el valor inicial.",
      "Ingresá el valor final.",
      "Ingresá la cantidad de años.",
      "Leé el CAGR en porcentaje.",
    ],
    faq: [
      {
        q: "CAGR vs average annual return?",
        a: "A simple average of yearly returns can differ from CAGR when returns vary. CAGR is the geometric path that links start to end in N years.",
      },
      {
        q: "Can CAGR be negative?",
        a: "Yes, if the end value is lower than the start value over the period.",
      },
    ],
    faqEs: [
      {
        q: "¿CAGR o promedio de retornos anuales?",
        a: "El promedio simple de retornos anuales puede diferir del CAGR cuando los años varían. El CAGR es la vía geométrica que une inicio y fin en N años.",
      },
      {
        q: "¿Puede ser negativo?",
        a: "Sí, si el valor final es menor que el inicial en el período.",
      },
    ],
  },

  "tasa-interna-de-retorno": {
    metaTitle: "IRR Calculator — Internal Rate of Return | UtiliHub",
    metaTitleEs: "Calculadora de TIR — tasa interna de retorno | UtiliHub",
    metaDescription:
      "Free IRR calculator. Enter the initial investment, the annual cash flow, and the years to get the internal rate of return that makes the NPV zero. Formula, example, and FAQ.",
    metaDescriptionEs:
      "Calculadora de TIR gratis. Ingresa la inversión inicial, el flujo anual y los años para obtener la tasa interna de retorno que hace el VAN cero. Con fórmula, ejemplo y FAQ.",
    intro:
      "The internal rate of return (IRR) is the discount rate that makes the net present value of an investment zero. Enter the initial investment and the annual cash flow to get it instantly.",
    introEs:
      "La tasa interna de retorno (TIR) es la tasa de descuento que hace que el valor actual neto de una inversión sea cero. Ingresa la inversión inicial y el flujo anual para obtenerla al instante.",
    about: [
      "The IRR is the rate r that satisfies −C0 + Σ CFt / (1 + r)^t = 0. It answers a simple question: what annual return does this investment yield if held for the full term?",
      "Example: 10,000 invested today that returns 3,000 per year for 5 years has an IRR of about 15.2%, because 3,000 × (1 − (1+r)^−5) / r = 10,000 at r ≈ 15.2%.",
      "The decision rule: accept a project when its IRR is above your required rate (cost of capital or the return of the best alternative with similar risk).",
    ],
    aboutEs: [
      "La TIR es la tasa r que cumple −C0 + Σ CFt / (1 + r)^t = 0. Responde una pregunta simple: ¿qué rentabilidad anual da esta inversión si se mantiene todo el plazo?",
      "Ejemplo: 10.000 invertidos hoy que devuelven 3.000 al año durante 5 años tienen una TIR de unos 15,2%, porque 3.000 × (1 − (1+r)^−5) / r = 10.000 con r ≈ 15,2%.",
      "La regla de decisión: acepta un proyecto cuando su TIR supera tu tasa exigida (costo de capital o el retorno de la mejor alternativa con riesgo similar).",
    ],
    steps: [
      "Enter the initial investment (as a positive amount).",
      "Enter the constant annual cash flow and the number of years.",
      "Read the IRR and compare it with your required rate of return.",
    ],
    stepsEs: [
      "Ingresa la inversión inicial (como monto positivo).",
      "Ingresa el flujo anual constante y la cantidad de años.",
      "Lee la TIR y compárala con tu tasa de retorno exigida.",
    ],
    faq: [
      {
        q: "What is the IRR?",
        a: "The discount rate that makes the NPV equal to zero: it is the annual return the project yields if the cash flows arrive as expected.",
      },
      {
        q: "How is the IRR calculated?",
        a: "There is no closed formula in general; the tool solves NPV = 0 numerically (bisection). For a constant annuity you can solve 3,000 × (1 − (1+r)^−5) / r = 10,000 directly.",
      },
      {
        q: "What are the limitations?",
        a: "This calculator models one initial outlay and a constant annual cash flow. Projects with irregular or sign-changing cash flows can have several IRRs or none, so use the NPV as a cross-check.",
      },
    ],
    faqEs: [
      {
        q: "¿Qué es la TIR?",
        a: "La tasa de descuento que hace el VAN igual a cero: es la rentabilidad anual del proyecto si los flujos llegan según lo previsto.",
      },
      {
        q: "¿Cómo se calcula la TIR?",
        a: "En general no hay fórmula cerrada; la herramienta resuelve VAN = 0 numéricamente (bisección). Para una anualidad constante se puede despejar 3.000 × (1 − (1+r)^−5) / r = 10.000.",
      },
      {
        q: "¿Cuáles son sus limitaciones?",
        a: "Esta calculadora modela un desembolso inicial y un flujo anual constante. Proyectos con flujos irregulares o que cambian de signo pueden tener varias TIR o ninguna, así que usa el VAN como verificación.",
      },
    ],
  },
};
