/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EducationBoard, GradeLevel, RecentlyStudied, RecommendedTopic } from "./types";

export interface TopicItem {
  name: string;
  description: string;
  learningGoal: string;
}

export interface ChapterItem {
  id: string;
  name: string;
  topics: TopicItem[];
}

export interface SubjectItem {
  name: string;
  icon: string;
  chapters: ChapterItem[];
}

export interface BoardCurriculum {
  [grade: string]: SubjectItem[];
}

export const ACADEMIC_CURRICULUM: Record<EducationBoard, BoardCurriculum> = {
  [EducationBoard.CBSE]: {
    [GradeLevel.GRADE_6]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "cbse-6-sci-1",
            name: "Components of Food",
            topics: [
              { name: "Nutrients in Food", description: "Carbohydrates, fats, proteins, vitamins, and minerals", learningGoal: "Identify various food components and their nutritional values" },
              { name: "Balanced Diet", description: "What constitutes a balanced nutrition", learningGoal: "Design a healthy meal plan" },
              { name: "Deficiency Diseases", description: "Vitamins and minerals deficiency effects", learningGoal: "Understand diseases like rickets, scurvy, and anemia" }
            ]
          },
          {
            id: "cbse-6-sci-2",
            name: "Sorting Materials into Groups",
            topics: [
              { name: "Properties of Materials", description: "Appearance, hardness, solubility, transparency", learningGoal: "Classify substances based on physical attributes" },
              { name: "Floatation and Conduction", description: "Buoyancy and heat/electricity transmission", learningGoal: "Contrast floating and sinking behaviors" }
            ]
          }
        ]
      },
      {
        name: "Mathematics",
        icon: "calculator",
        chapters: [
          {
            id: "cbse-6-math-1",
            name: "Knowing Our Numbers",
            topics: [
              { name: "Comparing Numbers", description: "Place values, ascending and descending order", learningGoal: "Master large number structures up to 8 digits" },
              { name: "Estimation", description: "Rounding off to nearest tens, hundreds, thousands", learningGoal: "Estimate arithmetic operations quickly" },
              { name: "Roman Numerals", description: "Notation rules for Roman numbers", learningGoal: "Convert Indo-Arabic numerals to Roman numerals" }
            ]
          },
          {
            id: "cbse-6-math-2",
            name: "Whole Numbers",
            topics: [
              { name: "Successor and Predecessor", description: "Introduction to 0 and number lines", learningGoal: "Represent whole numbers visually" },
              { name: "Properties of Whole Numbers", description: "Closure, commutative, associative, distributive laws", learningGoal: "Apply properties to simplify operations" }
            ]
          }
        ]
      }
    ],
    [GradeLevel.GRADE_7]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "cbse-7-sci-1",
            name: "Nutrition in Plants",
            topics: [
              { name: "Photosynthesis", description: "Chlorophyll, sunlight, carbon dioxide, water processing", learningGoal: "Understand how autotrophs produce glucose" },
              { name: "Other Modes of Nutrition", description: "Heterotrophs, parasitic, saprotrophic, symbiotic plants", learningGoal: "Analyze non-green plant adaptations" }
            ]
          },
          {
            id: "cbse-7-sci-2",
            name: "Heat",
            topics: [
              { name: "Temperature Measurement", description: "Clinical and laboratory thermometers", learningGoal: "Read temperatures in Celsius and Fahrenheit" },
              { name: "Transfer of Heat", description: "Conduction, convection, and radiation", learningGoal: "Explain real-world thermal behaviors" }
            ]
          }
        ]
      },
      {
        name: "Mathematics",
        icon: "calculator",
        chapters: [
          {
            id: "cbse-7-math-1",
            name: "Integers",
            topics: [
              { name: "Multiplication of Integers", description: "Sign multiplication properties and laws", learningGoal: "Solve complex nested sign calculations" },
              { name: "Division of Integers", description: "Divisibility properties and order of operations", learningGoal: "Solve expressions using BODMAS rules with integers" }
            ]
          },
          {
            id: "cbse-7-math-2",
            name: "Fractions and Decimals",
            topics: [
              { name: "Multiplication of Fractions", description: "Product of numerators and denominators", learningGoal: "Find fractional portions of quantities" },
              { name: "Division of Fractions", description: "Reciprocal multiplication method", learningGoal: "Solve reciprocal word problems" }
            ]
          }
        ]
      }
    ],
    [GradeLevel.GRADE_8]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "cbse-8-sci-1",
            name: "Microorganisms: Friend and Foe",
            topics: [
              { name: "Types of Microbes", description: "Bacteria, fungi, algae, protozoa, viruses", learningGoal: "Classify micro-life according to morphology" },
              { name: "Medicinal Use of Microbes", description: "Antibiotics and vaccines production", learningGoal: "Explain immunological antibody memory" },
              { name: "Harmful Microbes", description: "Pathogens, food poisoning, and preservation", learningGoal: "Prevent bacterial and chemical spoilage" }
            ]
          },
          {
            id: "cbse-8-sci-2",
            name: "Force and Pressure",
            topics: [
              { name: "Types of Forces", description: "Contact (friction, muscular) and non-contact (magnetic, electrostatic, gravity)", learningGoal: "Calculate net resultant force vectors" },
              { name: "Pressure and Fluid Pressure", description: "Force per unit area, atmospheric pressure columns", learningGoal: "Understand hydraulics and altitude pressure drop" }
            ]
          }
        ]
      },
      {
        name: "Mathematics",
        icon: "calculator",
        chapters: [
          {
            id: "cbse-8-math-1",
            name: "Rational Numbers",
            topics: [
              { name: "Properties of Rational Numbers", description: "Closure, commutativity, distributivity, additive inverse", learningGoal: "Perform advanced fractions calculations" },
              { name: "Representation on Number Line", description: "Plotting fractions and decimal densities", learningGoal: "Insert rational values between two limits" }
            ]
          },
          {
            id: "cbse-8-math-2",
            name: "Linear Equations in One Variable",
            topics: [
              { name: "Solving Linear Equations", description: "Transposition and balancing techniques", learningGoal: "Deconstruct multi-step equations" },
              { name: "Word Problem Applications", description: "Formulating expressions for age, currency, dimensions", learningGoal: "Convert conversational puzzles to linear formulas" }
            ]
          }
        ]
      }
    ],
    [GradeLevel.GRADE_9]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "cbse-9-sci-1",
            name: "Matter in Our Surroundings",
            topics: [
              { name: "States of Matter", description: "Solids, liquids, gases, plasma, Bose-Einstein condensate", learningGoal: "Detail kinetic molecular properties" },
              { name: "Latent Heat", description: "Latent heat of fusion and vaporization", learningGoal: "Explain energy graphs during phase transitions" },
              { name: "Evaporation & Cooling", description: "Surface area, temperature, wind, and humidity effects", learningGoal: "Compare boiling with evaporative cooling principles" }
            ]
          },
          {
            id: "cbse-9-sci-2",
            name: "The Fundamental Unit of Life: Cell",
            topics: [
              { name: "Cell Structure", description: "Plasma membrane, nucleus, cytoplasm, cell wall", learningGoal: "Explain semi-permeability and selective transport" },
              { name: "Cell Organelles", description: "Mitochondria, Ribosomes, Golgi Apparatus, Plastids", learningGoal: "Contrast energy generators, protein creators, and synthesizers" }
            ]
          }
        ]
      },
      {
        name: "Mathematics",
        icon: "calculator",
        chapters: [
          {
            id: "cbse-9-math-1",
            name: "Number Systems",
            topics: [
              { name: "Irrational Numbers", description: "Surds, proving irrationality, and number density", learningGoal: "Represent √2 and √3 on the number line" },
              { name: "Rationalising the Denominator", description: "Conjugate multiplication for radical expressions", learningGoal: "Simplify complex radical denominators" }
            ]
          },
          {
            id: "cbse-9-math-2",
            name: "Polynomials",
            topics: [
              { name: "Remainder Theorem", description: "Evaluating zero functions and factorization factors", learningGoal: "Determine exact polynomial factors" },
              { name: "Algebraic Identities", description: "Identity expansion up to degree 3, binomials", learningGoal: "Apply identities to expand complex expressions" }
            ]
          }
        ]
      }
    ],
    [GradeLevel.GRADE_10]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "cbse-10-sci-1",
            name: "Chemical Reactions and Equations",
            topics: [
              { name: "Balancing Chemical Equations", description: "Law of Conservation of Mass, stoichiometric coefficient rules", learningGoal: "Formulate perfectly balanced chemical steps" },
              { name: "Types of Chemical Reactions", description: "Combination, decomposition, displacement, double displacement", learningGoal: "Identify oxidation, reduction, and precipitation" }
            ]
          },
          {
            id: "cbse-10-sci-2",
            name: "Light - Reflection and Refraction",
            topics: [
              { name: "Mirror Formula and Magnification", description: "Concave and convex focal math, Cartesian signs", learningGoal: "Calculate virtual/real image properties" },
              { name: "Refractive Index & Lens Formula", description: "Snell's Law, optical densities, lens parameters", learningGoal: "Predict light bending across various mediums" }
            ]
          }
        ]
      },
      {
        name: "Mathematics",
        icon: "calculator",
        chapters: [
          {
            id: "cbse-10-math-1",
            name: "Real Numbers",
            topics: [
              { name: "Fundamental Theorem of Arithmetic", description: "Prime factor uniqueness, LCM-HCF mappings", learningGoal: "Prove irrationality of √5 using contradictions" }
            ]
          },
          {
            id: "cbse-10-math-2",
            name: "Quadratic Equations",
            topics: [
              { name: "Solving by Factoring & Formula", description: "Sridharacharya formula, completing the square", learningGoal: "Solve complex quadratic equations" },
              { name: "Nature of Roots", description: "The Discriminant (b² - 4ac) behaviors", learningGoal: "Predict real, equal, or complex roots instantly" }
            ]
          }
        ]
      }
    ]
  },
  [EducationBoard.ICSE]: {
    [GradeLevel.GRADE_8]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "icse-8-sci-1",
            name: "Matter & Physical Quantities",
            topics: [
              { name: "Kinetic Theory of Matter", description: "Forces of cohesion, adhesion, molecular arrangements", learningGoal: "Explain changes of state via energy maps" }
            ]
          }
        ]
      }
    ],
    [GradeLevel.GRADE_10]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "icse-10-sci-1",
            name: "Force, Work, Power and Energy",
            topics: [
              { name: "Moment of a Force", description: "Torque, equilibrium principles, lever machines", learningGoal: "Identify mechanical advantage across lever classes" }
            ]
          }
        ]
      }
    ]
  },
  [EducationBoard.STATE_BOARD]: {
    [GradeLevel.GRADE_8]: [
      {
        name: "Science",
        icon: "flask-conical",
        chapters: [
          {
            id: "sb-8-sci-1",
            name: "Crop Production and Management",
            topics: [
              { name: "Agricultural Practices", description: "Sowing, irrigation, weeding, harvesting, and storage", learningGoal: "Understand crop rotation and soil preparation" }
            ]
          }
        ]
      }
    ]
  }
};

export const RECENTLY_STUDIED_MOCK: RecentlyStudied[] = [
  { topic: "Photosynthesis", subject: "Science", date: "Yesterday", progress: 85 },
  { topic: "Fractions and Decimals", subject: "Mathematics", date: "3 days ago", progress: 60 },
  { topic: "Components of Food", subject: "Science", date: "5 days ago", progress: 100 }
];

export const RECOMMENDED_TOPICS_MOCK: RecommendedTopic[] = [
  { topic: "Light - Reflection and Refraction", subject: "Science", difficulty: "Challenging", estimatedMin: 25 },
  { topic: "Linear Equations in One Variable", subject: "Mathematics", difficulty: "Medium", estimatedMin: 15 },
  { topic: "Properties of Whole Numbers", subject: "Mathematics", difficulty: "Easy", estimatedMin: 10 }
];

export const STUDY_TIPS = [
  "Instead of memorizing definitions, try teaching the topic to your parents or a pet in simple terms!",
  "Take a 5-minute break for every 25 minutes of focused learning. The brain processes memory during breaks.",
  "Look around you! Almost every science concept is happening in your kitchen, backyard, or even in a glass of water.",
  "Nexora can explain anything in up to 10 different ways. If you don't understand, ask us to give an analogy!",
  "Quizzes are not exams; they are maps to see which road your thoughts traveled on. Enjoy making mistakes!"
];
