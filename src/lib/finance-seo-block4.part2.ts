// Part 2 of 3 — entries of FINANCE_SEO_BLOCK4, split from finance-seo-block4.ts on 2026-11-04. Add new entries in the smallest part.
import type { FinanceSeoBlock4 } from "./finance-seo-block4";

export const FINANCE_SEO_BLOCK4_PART2: Record<string, FinanceSeoBlock4> = {
  "pago-anticipado-de-prestamo": {
    metaTitle: "Early Loan Repayment Calculator | UtiliHub",
    metaTitleEs: "Calculadora de pago anticipado de préstamo | UtiliHub",
    metaDescription:
      "Estimate interest and time saved when you make extra loan payments. Free early repayment calculator.",
    metaDescriptionEs:
      "Estimá el interés y el tiempo que ahorrás con pagos extra de un préstamo. Calculadora de pago anticipado gratis.",
    intro:
      "See how extra payments shorten a loan and reduce total interest compared with the original schedule.",
    introEs:
      "Mirá cómo los pagos extra acortan el préstamo y bajan el interés total frente al plan original.",
    about: [
      "Extra principal payments reduce the balance faster so later interest accrues on a smaller amount. The benefit depends on rate, remaining term, and how large the extras are.",
      "This calculator compares a baseline amortizing schedule with a scenario that includes additional payments.",
      "Confirm with your lender whether prepayment penalties apply and whether extras go to principal by default.",
    ],
    aboutEs: [
      "Los pagos extra de capital bajan el saldo más rápido y el interés futuro se aplica sobre menos deuda. El beneficio depende de la tasa, el plazo restante y el tamaño de los extras.",
      "Esta calculadora compara un plan amortizable base con un escenario con pagos adicionales.",
      "Confirmá con el prestamista si hay penalidad por prepago y si los extras van a capital por defecto.",
    ],
    steps: [
      "Enter the loan balance, rate, and remaining term.",
      "Add the extra payment amount and frequency.",
      "Compare months saved and interest saved.",
    ],
    stepsEs: [
      "Ingresá saldo, tasa y plazo restante.",
      "Sumá el monto y la frecuencia del pago extra.",
      "Compará meses e interés ahorrados.",
    ],
    faq: [
      {
        q: "Is it better to invest than prepay?",
        a: "It depends on after-tax investment return versus the loan rate, risk tolerance, and liquidity needs. The calculator only shows the loan-side math.",
      },
      {
        q: "Monthly vs lump-sum extra?",
        a: "Regular extras and one-time principal payments both help; the tool lets you model the pattern you plan to use.",
      },
    ],
    faqEs: [
      {
        q: "¿Conviene más invertir que prepagar?",
        a: "Depende del retorno después de impuestos vs la tasa del préstamo, el riesgo y la liquidez. La calculadora solo muestra la matemática del préstamo.",
      },
      {
        q: "¿Extra mensual o pago único?",
        a: "Ambos ayudan; modelá el patrón que planeás usar.",
      },
    ],
  },
  "valor-actual-neto": {
    metaTitle: "NPV Calculator — Net Present Value | UtiliHub",
    metaTitleEs: "Calculadora de VAN — valor actual neto | UtiliHub",
    metaDescription:
      "Free NPV calculator. Discount future cash flows at your rate and decide if an investment adds value. Formula, example, and FAQ.",
    metaDescriptionEs:
      "Calculadora de VAN gratis. Descontá los flujos futuros a tu tasa y decidí si una inversión agrega valor. Fórmula, ejemplo y FAQ.",
    intro:
      "Net present value discounts each future cash flow to today at your discount rate and subtracts the initial investment: NPV = −C0 + Σ CFt / (1 + r)^t. A positive NPV means the project returns more than your required rate.",
    introEs:
      "El valor actual neto descuenta cada flujo futuro a hoy con tu tasa de descuento y resta la inversión inicial: VAN = −C0 + Σ CFt / (1 + r)^t. Un VAN positivo significa que el proyecto rinde más que tu tasa exigida.",
    about: [
      "NPV compares money across time. One dollar received in five years is worth less than a dollar today because today's dollar could be invested at your discount rate. Discounting each cash flow puts everything in today's terms.",
      "The classic rule: accept projects with NPV > 0 and reject those with NPV < 0. Between mutually exclusive options, prefer the higher NPV at the same risk and horizon.",
      "This calculator uses a constant annual cash flow, the most common quick check. For irregular cash flows or changing rates, discount each year separately; the decision logic stays the same.",
    ],
    aboutEs: [
      "El VAN compara dinero en el tiempo: un dólar recibido en cinco años vale menos que uno hoy, porque el de hoy puede invertirse a tu tasa de descuento. Descontar cada flujo lo lleva todo a valores de hoy.",
      "La regla clásica: aceptá proyectos con VAN > 0 y rechazá los de VAN < 0. Entre opciones excluyentes, elegí el VAN más alto con igual riesgo y horizonte.",
      "Esta calculadora usa un flujo anual constante, el chequeo rápido más habitual. Para flujos irregulares o tasas cambiantes, descontá cada año por separado; la lógica de decisión no cambia.",
    ],
    steps: [
      "Enter the initial investment (as a positive amount).",
      "Enter the annual cash flow, the discount rate, and the number of years.",
      "Read the NPV and the indicative decision.",
      "Test a higher discount rate to see how sensitive the project is to your required return.",
    ],
    stepsEs: [
      "Ingresá la inversión inicial (como monto positivo).",
      "Ingresá el flujo anual, la tasa de descuento y la cantidad de años.",
      "Leé el VAN y la decisión indicativa.",
      "Probá una tasa más alta para ver qué tan sensible es el proyecto a tu retorno exigido.",
    ],
    faq: [
      {
        q: "What discount rate should I use?",
        a: "A common choice is your cost of capital or the return of a comparable alternative investment with similar risk. A higher rate makes NPV stricter with risky or distant cash flows.",
      },
      {
        q: "NPV vs IRR?",
        a: "IRR is the discount rate that makes NPV zero. NPV gives an absolute value and handles varying rates better; IRR is easier to compare but can be misleading between projects of different size or duration.",
      },
      {
        q: "What does a negative NPV mean?",
        a: "That the projected cash flows, discounted at your rate, do not recover the initial investment. It does not mean the project loses cash, only that it underperforms your required return.",
      },
    ],
    faqEs: [
      {
        q: "¿Qué tasa de descuento uso?",
        a: "Una opción habitual es tu costo de capital o el retorno de una alternativa comparable con riesgo similar. Una tasa más alta hace el VAN más exigente con flujos lejanos o riesgosos.",
      },
      {
        q: "¿VAN o TIR?",
        a: "La TIR es la tasa que hace el VAN igual a cero. El VAN da un valor absoluto y tolera mejor tasas variables; la TIR es más fácil de comparar pero puede inducir a error entre proyectos de distinto tamaño o duración.",
      },
      {
        q: "¿Qué significa un VAN negativo?",
        a: "Que los flujos proyectados, descontados a tu tasa, no recuperan la inversión inicial. No significa que el proyecto pierda efectivo, solo que rinde menos que tu retorno exigido.",
      },
    ],
  },
};
