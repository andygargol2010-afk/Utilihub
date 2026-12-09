import { makeTool, faq } from "./types";

const tool = makeTool(
  "calculadora-ratio-dorado",
  "Golden Ratio Calculator",
  "diseno",
  "calculator",
  "Divide any total length into golden ratio segments. φ ≈ 1.618.",
  [
    "golden ratio calculator",
    "calculadora ratio aureo",
    "calculadora ratio dorado",
    "golden ratio",
    "ratio aureo",
  ],
  {
    title: "Golden Ratio Calculator — φ Segments from Any Length | UtiliHub",
    description: "Free golden ratio calculator. Enter a total length in any unit and get the major (61.8%) and minor (38.2%) golden segments, instantly in your browser.",
    summaryEs: "Calcula los segmentos de la proporción áurea (φ ≈ 1,618) a partir de una longitud total: segmento mayor (61,8%) y menor (38,2%), en cualquier unidad.",
  },
);
tool.faq.push(faq("What is the golden ratio?", "Approximately 1.618, often used in design and nature for aesthetically pleasing proportions."));
tool.faq.push(faq("How are the segments calculated?", "Given a total length L: the major segment is L ÷ φ (about 61.8% of L), the minor segment is L − major (about 38.2% of L), and major ÷ minor = φ ≈ 1.618. The result uses the same unit you enter (px, cm, in, etc.)."));
tool.faq.push(faq("Where is the golden ratio used?", "Layout grids, typography scales, logo composition, and photography framing, among other design applications."));

export const GOLDEN_RATIO_CALCULATOR_TOOLS = [tool];
