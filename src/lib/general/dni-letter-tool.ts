import { makeTool, faq } from "./types";

/** Gap: CUIT and IBAN exist; Spanish DNI/NIE letter (mod 23, X/Y/Z) does not. */
export const DNI_LETTER_TOOLS = [
  makeTool(
    "letra-dni-nie",
    "Spanish DNI and NIE letter",
    "utilidades",
    "text",
    "Calculate or check the control letter of a Spanish DNI or NIE.",
    [
      "spanish dni letter calculator",
      "nie check letter",
      "calcular letra del dni",
      "letra nie",
      "digito control dni",
    ],
    {
      mode: "dni-letter",
      title: "Spanish DNI and NIE Letter Calculator | UtiliHub",
      description:
        "Get the control letter for a Spanish DNI or NIE. 12345678 is Z. X1234567 is L. Checks a letter you already have. Runs in the browser.",
    },
  ),
];

toolFaq();
function toolFaq() {
  const tool = DNI_LETTER_TOOLS[0];
  tool.faq.push(
    faq(
      "What is the formula for the DNI letter?",
      "Divide the 8-digit DNI number by 23 and take the remainder. The letter is the character at that position in the string \"TRWAGMYFPDXBNJZSQVHLCKE\". For example, 12345678 mod 23 = 14, and position 14 is Z, so 12345678 → 12345678-Z.",
    ),
  );
  tool.faq.push(
    faq(
      "How is the NIE letter calculated?",
      "Replace the NIE prefix first: X = 0, Y = 1, Z = 2, then apply the same mod 23 rule to the 8-digit number. For example, X1234567 becomes 01234567, which gives the letter L.",
    ),
  );
  tool.faq.push(
    faq(
      "Can the tool validate a DNI or NIE I already have?",
      "Yes. Enter the full number with its letter and the tool recalculates the letter with the same formula and tells you whether it matches.",
    ),
  );
}
