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

  // ===========================================================================
  // ADDITIONAL PRACTICE QUESTIONS — these flesh out each per-section practice
  // test so every unit has ~10 questions to drill.
  // ===========================================================================

  // --- Unit 1 — Transformations & Triangle Congruence ---
  {
    id: "q37",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt: "Point $(4,1)$ is rotated $90^\\circ$ counterclockwise about the origin. What is the image?",
    choices: ["$(-1, 4)$", "$(1, -4)$", "$(-4, -1)$", "$(4, -1)$"],
    answer: 0,
    explanation:
      "A $90^\\circ$ counterclockwise rotation about the origin uses $(x,y)\\to(-y,x)$, so $(4,1)\\to(-1,4)$.",
  },
  {
    id: "q38",
    unit: "Transformations & Congruence",
    type: "numeric",
    prompt: "A translation maps $(2,-3)$ to $(7,1)$. By how many units does it shift in the $x$-direction?",
    answer: 5,
    explanation: "The x-coordinate goes from $2$ to $7$, a shift of $7-2 = 5$.",
  },
  {
    id: "q39",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt: "Which transformation reverses orientation (produces a mirror image)?",
    choices: ["Reflection", "Translation", "Rotation", "None of these"],
    answer: 0,
    explanation:
      "A reflection flips the figure, reversing its orientation. Translations and rotations preserve orientation.",
  },
  {
    id: "q40",
    unit: "Transformations & Congruence",
    type: "mc",
    prompt:
      "In $\\triangle ABC$ and $\\triangle DEF$, $AB = DE$, $BC = EF$, and $\\angle B = \\angle E$. Which postulate proves them congruent?",
    choices: ["SAS", "SSS", "AAA", "HL"],
    answer: 0,
    explanation: "$\\angle B$ is included between sides $AB$ and $BC$, so this is Side-Angle-Side (SAS).",
  },

  // --- Unit 2 — Similarity & Dilations ---
  {
    id: "q41",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt:
      "A triangle with sides $3$, $4$, and $5$ is dilated by a scale factor of $4$. Find the perimeter of the image.",
    answer: 48,
    explanation: "Original perimeter $= 3+4+5 = 12$; dilation multiplies lengths by $4$: $12 \\times 4 = 48$.",
  },
  {
    id: "q42",
    unit: "Similarity & Dilations",
    type: "mc",
    prompt: "If two similar figures have a scale factor of $k$, the ratio of their areas is:",
    choices: ["$k^2$", "$k$", "$2k$", "$\\sqrt{k}$"],
    answer: 0,
    explanation: "Area scales by the square of the linear scale factor, so the area ratio is $k^2$.",
  },
  {
    id: "q43",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt:
      "A $6$-ft-tall person casts a $4$-ft shadow. At the same time a nearby tree casts a $20$-ft shadow. How tall is the tree (in feet)?",
    answer: 30,
    explanation: "Similar triangles: $\\tfrac{6}{4} = \\tfrac{h}{20}$, so $h = 20 \\times 1.5 = 30$ ft.",
  },
  {
    id: "q44",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt: "$\\triangle ABC \\sim \\triangle DEF$ with $AB:DE = 2:3$. If $AB = 10$, find $DE$.",
    answer: 15,
    explanation: "$\\tfrac{10}{DE} = \\tfrac{2}{3}$, so $DE = 10 \\times \\tfrac{3}{2} = 15$.",
  },
  {
    id: "q45",
    unit: "Similarity & Dilations",
    type: "mc",
    prompt: "A dilation with a scale factor between $0$ and $1$ produces an image that is:",
    choices: [
      "Smaller than the original",
      "Larger than the original",
      "Congruent to the original",
      "A reflection of the original",
    ],
    answer: 0,
    explanation: "A positive scale factor less than $1$ shrinks the figure, so the image is smaller.",
  },
  {
    id: "q46",
    unit: "Similarity & Dilations",
    type: "numeric",
    prompt:
      "On a map, $1$ inch represents $25$ miles. Two cities are $3.5$ inches apart on the map. How many miles apart are they?",
    answer: 87.5,
    tolerance: 0.01,
    explanation: "$3.5 \\times 25 = 87.5$ miles.",
  },

  // --- Unit 3 — Right Triangle Trigonometry ---
  {
    id: "q47",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt:
      "In a right triangle, the side adjacent to a $60^\\circ$ angle is $8$ and the hypotenuse is $16$. Find $\\cos(60^\\circ)$ as a decimal.",
    answer: 0.5,
    tolerance: 0.01,
    explanation: "$\\cos(60^\\circ) = \\tfrac{\\text{adjacent}}{\\text{hypotenuse}} = \\tfrac{8}{16} = 0.5$.",
  },
  {
    id: "q48",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt:
      "In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle the shorter leg is $5$. Find the longer leg (round to 2 decimal places).",
    answer: 8.66,
    tolerance: 0.05,
    accept: ["5\\sqrt3", "5sqrt3", "5√3"],
    explanation: "The longer leg is $\\sqrt{3}$ times the shorter leg: $5\\sqrt{3} \\approx 8.66$.",
  },
  {
    id: "q49",
    unit: "Right Triangle Trigonometry",
    type: "mc",
    prompt:
      "From the top of a building the angle of depression to a car is $40^\\circ$. What is the angle of elevation from the car to the top of the building?",
    choices: ["$40^\\circ$", "$50^\\circ$", "$140^\\circ$", "Cannot be determined"],
    answer: 0,
    explanation:
      "The angle of depression and the angle of elevation are alternate interior angles, so they are equal: $40^\\circ$.",
  },
  {
    id: "q50",
    unit: "Right Triangle Trigonometry",
    type: "numeric",
    prompt:
      "A ladder leans against a wall, reaching $12$ ft up the wall with its base $5$ ft from the wall. How long is the ladder (in feet)?",
    answer: 13,
    explanation: "$\\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$.",
  },

  // --- Unit 4 — Quadratic Functions & Graphing ---
  {
    id: "q51",
    unit: "Quadratic Functions",
    type: "mc",
    prompt: "The function $y = -(x+2)^2 + 9$ has a:",
    choices: [
      "Maximum value of $9$",
      "Minimum value of $9$",
      "Maximum value of $-2$",
      "Minimum value of $-2$",
    ],
    answer: 0,
    explanation:
      "The negative leading coefficient opens the parabola downward, so the vertex $(-2, 9)$ is a maximum; the maximum value is $9$.",
  },
  {
    id: "q52",
    unit: "Quadratic Functions",
    type: "numeric",
    prompt: "For $y = 2(x-1)^2 - 3$, what is the $x$-coordinate of the vertex?",
    answer: 1,
    explanation: "In vertex form $y = a(x-h)^2 + k$, the vertex is at $x = h = 1$.",
  },
  {
    id: "q53",
    unit: "Quadratic Functions",
    type: "numeric",
    prompt:
      "A ball's height is modeled by $h = -16t^2 + 64t$. At what time $t$ (in seconds) does it reach its maximum height?",
    answer: 2,
    explanation: "The vertex is at $t = \\tfrac{-b}{2a} = \\tfrac{-64}{2(-16)} = 2$ seconds.",
  },
  {
    id: "q54",
    unit: "Quadratic Functions",
    type: "mc",
    prompt: "Compared to $y = x^2$, the graph of $y = x^2 - 5$ is:",
    choices: ["Shifted down 5", "Shifted up 5", "Shifted right 5", "Shifted left 5"],
    answer: 0,
    explanation: "Subtracting $5$ from the output moves every point down $5$ units.",
  },

  // --- Unit 5 — Solving Quadratics, Factoring & Polynomials ---
  {
    id: "q55",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Solve $x^2 + 6x + 9 = 0$.",
    answer: -3,
    explanation: "$x^2 + 6x + 9 = (x+3)^2 = 0$, so $x = -3$ (a double root).",
  },
  {
    id: "q56",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "Solve $x^2 - 4x + 3 = 0$. Enter the smaller solution.",
    answer: 1,
    explanation: "$(x-1)(x-3) = 0$ gives $x = 1$ or $x = 3$; the smaller is $1$.",
  },
  {
    id: "q57",
    unit: "Solving Quadratics & Factoring",
    type: "mc",
    prompt: "Factor completely: $2x^2 + 8x$.",
    choices: ["$2x(x+4)$", "$x(2x+8)$", "$2(x^2+4x)$", "$(2x+4)(x+2)$"],
    answer: 0,
    explanation:
      "The greatest common factor is $2x$: $2x^2 + 8x = 2x(x+4)$. The other options are not fully factored or are incorrect.",
  },
  {
    id: "q58",
    unit: "Solving Quadratics & Factoring",
    type: "numeric",
    prompt: "$x^2 + 7x + 10 = (x+2)(x+a)$. Find $a$.",
    answer: 5,
    explanation: "The factors of $10$ that add to $7$ are $2$ and $5$, so $a = 5$.",
  },

  // --- Unit 6 — Probability ---
  {
    id: "q59",
    unit: "Probability",
    type: "numeric",
    prompt: "Two fair coins are flipped. What is the probability of getting two heads? (decimal or fraction)",
    answer: 0.25,
    tolerance: 0.01,
    accept: ["1/4"],
    explanation: "$P(HH) = \\tfrac{1}{2} \\times \\tfrac{1}{2} = \\tfrac{1}{4} = 0.25$.",
  },
  {
    id: "q60",
    unit: "Probability",
    type: "numeric",
    prompt: "A bag holds $3$ red and $5$ blue marbles. What is $P(\\text{red})$? (decimal or fraction)",
    answer: 0.375,
    tolerance: 0.01,
    accept: ["3/8"],
    explanation: "$\\tfrac{3}{3+5} = \\tfrac{3}{8} = 0.375$.",
  },
  {
    id: "q61",
    unit: "Probability",
    type: "numeric",
    prompt:
      "Two cards are drawn from a $52$-card deck without replacement. What is $P(\\text{both aces})$? (round to 4 decimal places)",
    answer: 0.0045,
    tolerance: 0.0005,
    accept: ["1/221"],
    explanation: "$\\tfrac{4}{52} \\times \\tfrac{3}{51} = \\tfrac{12}{2652} = \\tfrac{1}{221} \\approx 0.0045$.",
  },
  {
    id: "q62",
    unit: "Probability",
    type: "mc",
    prompt:
      "When rolling two dice, the events “the first die shows 3” and “the second die shows 5” are:",
    choices: ["Independent", "Mutually exclusive", "Dependent", "Complementary"],
    answer: 0,
    explanation: "One die's outcome has no effect on the other, so the events are independent.",
  },

  // --- Unit 7 — Statistics & Modeling with Data ---
  {
    id: "q63",
    unit: "Statistics & Modeling",
    type: "numeric",
    prompt: "Find the mean of the data set: $4, 8, 10, 6, 12$.",
    answer: 8,
    explanation: "$\\tfrac{4+8+10+6+12}{5} = \\tfrac{40}{5} = 8$.",
  },
  {
    id: "q64",
    unit: "Statistics & Modeling",
    type: "numeric",
    prompt: "Find the median of the data set: $3, 7, 9, 2, 5$.",
    answer: 5,
    explanation: "Sorted: $2, 3, 5, 7, 9$. The middle value is $5$.",
  },
  {
    id: "q65",
    unit: "Statistics & Modeling",
    type: "mc",
    prompt: "A correlation coefficient of $r = 0.95$ indicates:",
    choices: [
      "A strong positive linear relationship",
      "A weak relationship",
      "A strong negative relationship",
      "No relationship",
    ],
    answer: 0,
    explanation: "An $r$ close to $+1$ indicates a strong positive linear relationship.",
  },
  {
    id: "q66",
    unit: "Statistics & Modeling",
    type: "numeric",
    prompt: "Find the range of the data set: $15, 22, 8, 30, 19$.",
    answer: 22,
    explanation: "Range $=$ maximum $-$ minimum $= 30 - 8 = 22$.",
  },
  {
    id: "q67",
    unit: "Statistics & Modeling",
    type: "mc",
    prompt: "Which measure of center is most affected by an outlier?",
    choices: ["Mean", "Median", "Mode", "Interquartile range"],
    answer: 0,
    explanation:
      "The mean uses every value, so a single extreme value pulls it strongly; the median resists outliers.",
  },
  {
    id: "q68",
    unit: "Statistics & Modeling",
    type: "mc",
    prompt: "In a two-way frequency table, a relative frequency expresses a cell's count as:",
    choices: [
      "A fraction or percent of a total",
      "A raw count",
      "The mean of the row",
      "The slope of a line",
    ],
    answer: 0,
    explanation:
      "Relative frequency is a cell count divided by a total (overall, row, or column), giving a fraction or percent.",
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

export interface Section {
  slug: string;
  /** Must exactly match the `unit` field on the questions in this section. */
  unit: string;
  title: string;
  blurb: string;
}

/** The per-section practice tests, in course order. */
export const SECTIONS: Section[] = [
  {
    slug: "transformations-congruence",
    unit: "Transformations & Congruence",
    title: "Transformations & Congruence",
    blurb: "Rigid motions, congruence criteria (SSS, SAS, ASA), and CPCTC.",
  },
  {
    slug: "similarity-dilations",
    unit: "Similarity & Dilations",
    title: "Similarity & Dilations",
    blurb: "Dilations, scale factor, AA similarity, and proportional reasoning.",
  },
  {
    slug: "right-triangle-trigonometry",
    unit: "Right Triangle Trigonometry",
    title: "Right Triangle Trigonometry",
    blurb: "SOH-CAH-TOA, the Pythagorean theorem, and special right triangles.",
  },
  {
    slug: "quadratic-functions",
    unit: "Quadratic Functions",
    title: "Quadratic Functions & Graphing",
    blurb: "Vertex form, axis of symmetry, intercepts, and transformations.",
  },
  {
    slug: "solving-quadratics-factoring",
    unit: "Solving Quadratics & Factoring",
    title: "Solving Quadratics & Factoring",
    blurb: "Factoring, square roots, the quadratic formula, and polynomials.",
  },
  {
    slug: "probability",
    unit: "Probability",
    title: "Probability",
    blurb: "Independent and conditional probability, complements, and two-way tables.",
  },
  {
    slug: "statistics-modeling",
    unit: "Statistics & Modeling",
    title: "Statistics & Modeling",
    blurb: "Center and spread, correlation, residuals, and two-way tables.",
  },
];

export function getQuestionsByUnit(unit: string): Question[] {
  return QUESTIONS.filter((q) => q.unit === unit);
}

export function getSectionBySlug(slug: string): Section | undefined {
  return SECTIONS.find((s) => s.slug === slug);
}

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
