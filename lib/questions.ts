// IM2A (California Integrated Math 2, Semester A) test question bank.
//
// Units covered (CPM Core Connections Integrated II, semester A):
//   1. Transformations & Triangle Congruence
//   2. Similarity & Dilations
//   3. Right Triangle Trigonometry
//   4. Quadratic Functions & Graphing
//   5. Solving Quadratics, Factoring & Polynomials
//   6. Probability
//   7. Statistics & Modeling with Data
//
// Math in prompts/choices uses LaTeX delimited by $...$ and is rendered with KaTeX.

export type QuestionType = "mc" | "numeric";

export interface Question {
  id: string;
  unit: string;
  type: QuestionType;
  prompt: string;
  /** Multiple-choice options (LaTeX allowed). */
  choices?: string[];
  /** For "mc": index of the correct choice. For "numeric": the canonical numeric answer. */
  answer: number;
  /** Numeric only: absolute tolerance for a correct match. Defaults to 0.001. */
  tolerance?: number;
  /** Numeric only: extra acceptable raw answers (e.g. fractions like "1/3"). */
  accept?: string[];
  /** Optional hint shown next to the input. */
  hint?: string;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  // ---------------------------------------------------------------------------
  // Unit 1 — Transformations & Triangle Congruence
  // ---------------------------------------------------------------------------
  {
    id: "q1",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt: "A triangle is reflected across a line. Which statement about the image is true?",
    choices: [
      "It is congruent to the original triangle",
      "It is larger than the original triangle",
      "It is smaller than the original triangle",
      "Its angle measures change",
    ],
    answer: 0,
    explanation:
      "Reflection is a rigid motion, so it preserves all side lengths and angle measures. The image is congruent to the original.",
  },
  {
    id: "q2",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt: "Which of the following is NOT a valid triangle congruence criterion?",
    choices: ["SSS", "SAS", "ASA", "SSA"],
    answer: 3,
    explanation:
      "SSS, SAS, ASA (and AAS, HL) prove congruence. SSA does not — two different triangles can share two sides and a non-included angle (the 'ambiguous case').",
  },
  {
    id: "q3",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt:
      "Two triangles have all three pairs of corresponding angles congruent (AAA). This guarantees the triangles are:",
    choices: [
      "Congruent",
      "Similar, but not necessarily congruent",
      "Neither similar nor congruent",
      "Always right triangles",
    ],
    answer: 1,
    explanation:
      "Equal angles force the same shape (similar) but say nothing about size, so the triangles are similar but may differ in scale.",
  },
  {
    id: "q4",
    unit: "Transformations & Congruence",
    type: "numeric",
    prompt: "Point $A(3,\\,-5)$ is reflected across the $x$-axis. What is the $y$-coordinate of its image?",
    answer: 5,
    explanation:
      "Reflecting across the x-axis sends $(x, y) \\to (x, -y)$, so $-5$ becomes $5$.",
  },
  {
    id: "q5",
    unit: "Transformations & Congruence",
    type: "numeric",
    prompt:
      "A figure is translated by the rule $(x,y) \\to (x+4,\\; y-2)$. The point $(1,7)$ maps to $(a,b)$. What is $a+b$?",
    answer: 10,
    explanation: "$(1+4,\\;7-2) = (5,5)$, and $5+5 = 10$.",
  },
  {
    id: "q6",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt:
      "In a proof, after showing two triangles are congruent you conclude that their corresponding parts are congruent. This step is justified by:",
    choices: ["CPCTC", "The Reflexive Property", "Vertical Angles Theorem", "SAS"],
    answer: 0,
    explanation:
      "CPCTC = 'Corresponding Parts of Congruent Triangles are Congruent.' It is used after congruence is established.",
  },

  // ---------------------------------------------------------------------------
  // Unit 2 — Similarity & Dilations
  // ---------------------------------------------------------------------------
  {
    id: "q7",
    unit: "Similarity & Dilations",
    type: "mc",
    prompt:
      "Two triangles each contain a $50^\\circ$ angle and a $60^\\circ$ angle. The triangles must be:",
    choices: [
      "Similar by AA",
      "Congruent by ASA",
      "Not similar",
      "Similar only if a pair of sides is equal",
    ],
    answer: 0,
    explanation:
      "If two angles of one triangle equal two angles of another, the third angles are equal too. By the AA criterion the triangles are similar.",
  },
  {
    id: "q8",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt:
      "A dilation centered at the origin maps the point $(2,3)$ to $(6,9)$. What is the scale factor?",
    answer: 3,
    explanation: "Each coordinate is multiplied by $3$: $2\\to6$ and $3\\to9$, so the scale factor is $3$.",
  },
  {
    id: "q9",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt:
      "$\\triangle ABC \\sim \\triangle DEF$ with $AB = 6$ and $BC = 8$. The corresponding side $DE = 9$. Find $EF$.",
    answer: 12,
    explanation:
      "The scale factor is $DE/AB = 9/6 = 1.5$. So $EF = 1.5 \\times BC = 1.5 \\times 8 = 12$.",
  },
  {
    id: "q10",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt:
      "Two similar polygons have a scale factor of $2:5$ (smaller to larger). The smaller polygon has perimeter $14$. Find the perimeter of the larger polygon.",
    answer: 35,
    explanation: "Perimeters share the scale factor: $14 \\times \\tfrac{5}{2} = 35$.",
  },

  // ---------------------------------------------------------------------------
  // Unit 3 — Right Triangle Trigonometry
  // ---------------------------------------------------------------------------
  {
    id: "q11",
    unit: "Right Triangle Trigonometry",
    type: "mc",
    prompt: "In a right triangle, $\\sin(\\theta)$ is equal to:",
    choices: [
      "$\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
      "$\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$",
      "$\\dfrac{\\text{opposite}}{\\text{adjacent}}$",
      "$\\dfrac{\\text{hypotenuse}}{\\text{opposite}}$",
    ],
    answer: 0,
    explanation: "SOH-CAH-TOA: $\\sin = \\text{opposite}/\\text{hypotenuse}$.",
  },
  {
    id: "q12",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt: "A right triangle has legs of length $9$ and $12$. Find the length of the hypotenuse.",
    answer: 15,
    explanation: "$\\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$.",
  },
  {
    id: "q13",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt:
      "In a right triangle, one acute angle is $30^\\circ$ and the hypotenuse is $10$. Find the length of the side opposite the $30^\\circ$ angle.",
    answer: 5,
    explanation: "$\\sin(30^\\circ) = \\tfrac{\\text{opp}}{10}$, and $\\sin(30^\\circ)=0.5$, so opposite $= 0.5 \\times 10 = 5$.",
  },
  {
    id: "q14",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt: "Find the measure (in degrees) of the acute angle $\\theta$ for which $\\tan(\\theta) = 1$.",
    answer: 45,
    hint: "degrees",
    explanation: "$\\tan(45^\\circ) = 1$ because the opposite and adjacent legs are equal.",
  },
  {
    id: "q15",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt:
      "In a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle each leg has length $5$. Find the length of the hypotenuse (round to 2 decimal places).",
    answer: 7.07,
    tolerance: 0.05,
    accept: ["5\\sqrt2", "5sqrt2", "5√2"],
    explanation: "Hypotenuse $= 5\\sqrt{2} \\approx 7.07$.",
  },
  {
    id: "q16",
    unit: "Right Triangle Trigonometry",
    type: "mc",
    prompt:
      "Standing $100$ ft from a tree, the angle of elevation to the top is $\\theta$. Which equation gives the tree's height $h$?",
    choices: [
      "$\\tan(\\theta) = \\dfrac{h}{100}$",
      "$\\sin(\\theta) = \\dfrac{h}{100}$",
      "$\\cos(\\theta) = \\dfrac{100}{h}$",
      "$\\tan(\\theta) = \\dfrac{100}{h}$",
    ],
    answer: 0,
    explanation:
      "Height is opposite the angle and the $100$ ft is adjacent, so $\\tan(\\theta) = \\text{opp}/\\text{adj} = h/100$.",
  },

  // ---------------------------------------------------------------------------
  // Unit 4 — Quadratic Functions & Graphing
  // ---------------------------------------------------------------------------
  {
    id: "q17",
    unit: "Quadratic Functions",
    type: "mc",
    prompt: "What is the vertex of $y = (x-3)^2 + 4$?",
    choices: ["$(3, 4)$", "$(-3, 4)$", "$(3, -4)$", "$(-3, -4)$"],
    answer: 0,
    explanation: "In vertex form $y = (x-h)^2 + k$ the vertex is $(h, k) = (3, 4)$.",
  },
  {
    id: "q18",
    unit: "Quadratic Functions",
    type: "numeric",
    prompt: "For $y = x^2 - 6x + 5$, the axis of symmetry is $x = \\;?$",
    answer: 3,
    explanation: "Axis of symmetry $x = \\dfrac{-b}{2a} = \\dfrac{6}{2} = 3$.",
  },
  {
    id: "q19",
    unit: "Quadratic Functions",
    type: "numeric",
    prompt:
      "For $y = x^2 - 6x + 5$, find the $y$-coordinate of the vertex (the minimum value).",
    answer: -4,
    explanation: "At $x = 3$: $y = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4$.",
  },
  {
    id: "q20",
    unit: "Quadratic Functions",
    type: "mc",
    prompt: "The parabola $y = -2x^2 + 3$ opens:",
    choices: ["Downward", "Upward", "To the left", "To the right"],
    answer: 0,
    explanation: "The leading coefficient $-2$ is negative, so the parabola opens downward.",
  },
  {
    id: "q21",
    unit: "Quadratic Functions",
    type: "numeric",
    prompt: "Find the $y$-intercept of $y = 2x^2 - 5x + 7$.",
    answer: 7,
    explanation: "Set $x = 0$: $y = 7$. The constant term is the $y$-intercept.",
  },
  {
    id: "q22",
    unit: "Quadratic Functions",
    type: "mc",
    prompt: "How many real $x$-intercepts does $y = x^2 + 4$ have?",
    choices: ["0", "1", "2", "Infinitely many"],
    answer: 0,
    explanation:
      "$x^2 + 4 = 0$ gives $x^2 = -4$, which has no real solutions, so the parabola never crosses the x-axis.",
  },

  // ---------------------------------------------------------------------------
  // Unit 5 — Solving Quadratics, Factoring & Polynomials
  // ---------------------------------------------------------------------------
  {
    id: "q23",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Solve $x^2 - 7x + 12 = 0$. Enter the larger solution.",
    answer: 4,
    explanation: "$(x-3)(x-4) = 0$ gives $x = 3$ or $x = 4$; the larger is $4$.",
  },
  {
    id: "q24",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Solve $x^2 - 5x - 14 = 0$. Enter the larger solution.",
    answer: 7,
    explanation: "$(x-7)(x+2) = 0$ gives $x = 7$ or $x = -2$; the larger is $7$.",
  },
  {
    id: "q25",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Solve $x^2 = 49$. Enter the positive solution.",
    answer: 7,
    explanation: "Taking square roots, $x = \\pm 7$; the positive solution is $7$.",
  },
  {
    id: "q26",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Find the discriminant of $2x^2 + 3x - 5$.",
    answer: 49,
    hint: "b² − 4ac",
    explanation: "$b^2 - 4ac = 3^2 - 4(2)(-5) = 9 + 40 = 49$.",
  },
  {
    id: "q27",
    unit: "Solving Quadratics & Factoring",
    type: "mc",
    prompt: "Factor $x^2 - 16$.",
    choices: ["$(x-4)(x+4)$", "$(x-4)^2$", "$(x+4)^2$", "$(x-8)(x+2)$"],
    answer: 0,
    explanation: "This is a difference of squares: $x^2 - 16 = (x-4)(x+4)$.",
  },
  {
    id: "q28",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Expand $(x+3)(x+5)$. What is the coefficient of $x$ in the result?",
    answer: 8,
    explanation: "$(x+3)(x+5) = x^2 + 8x + 15$, so the coefficient of $x$ is $8$.",
  },

  // ---------------------------------------------------------------------------
  // Unit 6 — Probability
  // ---------------------------------------------------------------------------
  {
    id: "q29",
    unit: "Probability",
    type: "numeric",
    prompt:
      "$P(A) = 0.5$ and $P(B) = 0.4$, and $A$ and $B$ are independent. Find $P(A \\text{ and } B)$.",
    answer: 0.2,
    tolerance: 0.005,
    explanation: "For independent events $P(A \\text{ and } B) = P(A)\\cdot P(B) = 0.5 \\times 0.4 = 0.2$.",
  },
  {
    id: "q30",
    unit: "Probability",
    type: "numeric",
    prompt:
      "A fair six-sided die is rolled. What is the probability of rolling a number greater than $4$? (Enter a decimal or a fraction.)",
    answer: 0.3333,
    tolerance: 0.01,
    accept: ["1/3", "2/6"],
    explanation: "Numbers greater than 4 are $\\{5,6\\}$: $\\tfrac{2}{6} = \\tfrac{1}{3} \\approx 0.333$.",
  },
  {
    id: "q31",
    unit: "Probability",
    type: "numeric",
    prompt:
      "In a class, $12$ students play soccer; $8$ of them also play basketball. If a soccer player is chosen at random, what is the probability they also play basketball? (Decimal or fraction.)",
    answer: 0.6667,
    tolerance: 0.01,
    accept: ["2/3", "8/12"],
    explanation: "This is conditional probability: $\\tfrac{8}{12} = \\tfrac{2}{3} \\approx 0.667$.",
  },
  {
    id: "q32",
    unit: "Probability",
    type: "mc",
    prompt: "Events $A$ and $B$ are independent if and only if:",
    choices: [
      "$P(A \\text{ and } B) = P(A)\\cdot P(B)$",
      "$P(A \\text{ and } B) = P(A) + P(B)$",
      "$P(A \\text{ or } B) = P(A)\\cdot P(B)$",
      "They cannot both occur",
    ],
    answer: 0,
    explanation:
      "Independence means one event does not affect the other, captured by $P(A \\text{ and } B) = P(A)\\cdot P(B)$.",
  },
  {
    id: "q33",
    unit: "Probability",
    type: "numeric",
    prompt: "If $P(\\text{rain}) = 0.3$, find $P(\\text{no rain})$.",
    answer: 0.7,
    tolerance: 0.005,
    explanation: "The complement: $1 - 0.3 = 0.7$.",
  },
  {
    id: "q34",
    unit: "Probability",
    type: "numeric",
    prompt:
      "One card is drawn from a standard $52$-card deck. What is the probability it is a King or a Queen? (Decimal or fraction.)",
    answer: 0.1538,
    tolerance: 0.01,
    accept: ["2/13", "8/52", "4/26"],
    explanation:
      "There are $4$ Kings and $4$ Queens (mutually exclusive): $\\tfrac{8}{52} = \\tfrac{2}{13} \\approx 0.154$.",
  },

  // ---------------------------------------------------------------------------
  // Unit 7 — Statistics & Modeling with Data
  // ---------------------------------------------------------------------------
  {
    id: "q35",
    unit: "Statistics & Modeling",
    type: "mc",
    prompt:
      "A scatterplot's points fall closely along a line going down from left to right. The correlation is best described as:",
    choices: ["Strong negative", "Strong positive", "No correlation", "Weak positive"],
    answer: 0,
    explanation:
      "A downward trend is a negative association; tightly clustered points mean it is strong — a strong negative correlation.",
  },
  {
    id: "q36",
    unit: "Statistics & Modeling",
    type: "mc",
    prompt: "In a linear model, a residual is defined as:",
    choices: [
      "actual $y$ value $-$ predicted $y$ value",
      "predicted $y$ value $-$ the slope",
      "the $y$-intercept of the line",
      "the correlation coefficient",
    ],
    answer: 0,
    explanation:
      "A residual measures prediction error: residual = observed (actual) value − value predicted by the line.",
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

/** Parse a user-entered numeric string, supporting simple fractions like "2/3". */
export function parseNumericInput(raw: string): number | null {
  if (raw == null) return null;
  let s = raw.trim().toLowerCase();
  if (s === "") return null;
  // strip a leading variable assignment like "x=" and trailing units/degree marks
  s = s.replace(/^[a-z]\s*=\s*/, "").replace(/[°\s]/g, "");
  // fraction a/b
  const frac = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  if (frac) {
    const num = parseFloat(frac[1]);
    const den = parseFloat(frac[2]);
    if (den === 0) return null;
    return num / den;
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : null;
}

/** Returns true if the user's answer to a question is correct. */
export function isCorrect(q: Question, userAnswer: string | number | null | undefined): boolean {
  if (userAnswer == null || userAnswer === "") return false;
  if (q.type === "mc") {
    return Number(userAnswer) === q.answer;
  }
  // numeric
  const raw = String(userAnswer).trim();
  // accept[] exact (normalized) matches first — e.g. radical forms
  if (q.accept) {
    const norm = raw.toLowerCase().replace(/\s/g, "");
    for (const a of q.accept) {
      if (a.toLowerCase().replace(/\s/g, "") === norm) return true;
    }
  }
  const val = parseNumericInput(raw);
  if (val == null) return false;
  const tol = q.tolerance ?? 0.001;
  return Math.abs(val - q.answer) <= tol;
}
