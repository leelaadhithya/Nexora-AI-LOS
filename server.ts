/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { initializeFirebaseAdmin } from "./server/firebaseAdmin.js";
import { AIService } from "./server/aiService.js";

dotenv.config();

// Initialize Firebase Admin on server boot
const { db: firestoreAdmin, auth: authAdmin } = initializeFirebaseAdmin();

// Lazily initialize Gemini client to avoid crashes on startup if the key is missing.
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (aiClient) return aiClient;
  
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ GEMINI_API_KEY environment variable is not defined! AI capabilities will be unavailable.");
    throw new Error("GEMINI_API_KEY is not defined. Please add it to your environment or secrets panel.");
  }
  
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  return aiClient;
}

// Resilient Offline/Free-Tier Quota Fallback Generator
function generateResilientFallback(type: string, params: any): any {
  const { topic, subject, grade, board, language, learningStyle, goal, query, message } = params;

  if (type === "search") {
    const q = (query || "").trim().toLowerCase();
    let title = "Academic Concept";
    let sub = "Science";
    let summary = "This topic explores fundamental balances in natural or mathematical structures.";
    let fullExplanation = "### Educational Concept Overview\n\nWelcome! Let's learn about this concept deeply with Nexora's curriculum alignment.";

    if (q.includes("photo") || q.includes("leaf") || q.includes("plant")) {
      title = "Photosynthesis";
      sub = "Science";
      summary = "How plants turn sunlight, water, and carbon dioxide into pure energy and oxygen.";
      fullExplanation = "### Photosynthesis: The Planetary Solar Factory\n\nEvery breath of oxygen you take is a result of plants capturing solar energy. Let's explore how leaves operate as microscopic solar-powered factories!\n\n#### Core Highlights:\n* **The Leaf Stove**: Tiny pigments called **chlorophyll** capture sunlight.\n* **The Stomata Doors**: Microscopic mouth-like openings breathe in carbon dioxide (CO₂).\n* **The Root Pipes**: Roots absorb water (H₂O) and pump it up to the leaves.";
    } else if (q.includes("fraction") || q.includes("math") || q.includes("ratio")) {
      title = "Algebraic Fractions";
      sub = "Mathematics";
      summary = "Mastering rational expressions by understanding variables, numerators, and denominators.";
      fullExplanation = "### Algebraic Fractions: The Rules of Proportions\n\nFractions represent divisions or parts of a whole. In algebra, we replace simple numbers with variables (like $x$ and $y$), but the fundamental rules of division remain the same!\n\n#### Core Highlights:\n* **The Division Bar**: Separates the **Numerator** (the part we have) and the **Denominator** (the total pieces).\n* **The Golden Rule**: Whatever arithmetic multiplication you do to the top, you MUST do to the bottom to maintain balance!";
    } else if (q.includes("reflect") || q.includes("light") || q.includes("mirror") || q.includes("lens")) {
      title = "Reflection of Light";
      sub = "Science";
      summary = "How light waves bounce off smooth boundaries to form beautiful virtual images.";
      fullExplanation = "### Reflection of Light: Mapping the Bounce\n\nLight behaves like an incredibly fast tennis ball. When it hits a highly polished surface like a silver mirror, it bounces off at the exact same angle it arrived!\n\n#### Core Highlights:\n* **Angle of Incidence ($i$)**: The angle at which light strikes the mirror surface.\n* **Angle of Reflection ($r$)**: The angle at which it bounces off.\n* **The Equal Law**: In flat plane mirrors, $\\text{Angle } i = \\text{Angle } r$.";
    } else {
      // General topic search fallback
      const capitalizedQuery = (query || "").charAt(0).toUpperCase() + (query || "").slice(1);
      title = capitalizedQuery;
      sub = "Science & Math Core";
      summary = `A fundamental educational topic about ${capitalizedQuery} in the school syllabus.`;
      fullExplanation = `### Understanding ${capitalizedQuery}\n\nLet's deconstruct the core mechanics of **${capitalizedQuery}** so you can master it for your board syllabus!\n\n#### 1. What is the Core Objective?\nThis concept deals with the fundamental relationship between variable quantities or biological cells. Instead of rote memorization, focus on how inputs trigger specific outputs.\n\n#### 2. Key Takeaways:\n* **First Principle**: All processes have a conservation balance.\n* **Real-World Impact**: Understanding this allows us to design models, write equations, and predict scientific patterns.`;
    }

    return {
      title,
      subject: sub,
      summary,
      fullExplanation,
      interactivePrompt: `Start full Nexora Masterclass on ${title}`
    };
  }

  if (type === "explain") {
    const t = (topic || "").trim();
    const s = subject || "Science";
    const lStyle = learningStyle || "Analogy-Based";
    
    let content = "";
    let analogies: string[] = [];
    let suggestedPrompts: string[] = [];

    if (t.toLowerCase().includes("photo")) {
      content = `### Deep Class: The Magic of Photosynthesis 🍃\n\nEvery single second you breathe, you are participating in a beautiful planetary loop powered by plants. Let's understand how leaves function as the world's most sophisticated solar-powered factories!\n\n#### 1. The Core Equation\nAt its heart, photosynthesis is a simple chemical recipe:\n$$\\text{6CO}_2 + \\text{6H}_2\\text{O} + \\text{Sunlight} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{6O}_2$$\n\nBut let's not just memorize it! Why does this happen?\n* **Carbon Dioxide (CO₂)** is taken from the air through microscopic mouth-like pores called **stomata**.\n* **Water (H₂O)** is sucked up by deep roots against gravity through continuous microscopic pipes called **xylem**.\n* **Sunlight** is captured by pigment traps called **chlorophyll** nestled inside cellular engines called **chloroplasts**.\n\n#### 2. The Two Stages: Day & Night shifts\n* **The Light-Dependent Reaction**: This happens on the thylakoid membranes during the day. The leaf captures solar photons, splits water molecules apart, releases Oxygen as a byproduct, and saves energy in battery molecules (ATP & NADPH).\n* **The Light-Independent Reaction (The Calvin Cycle)**: This happens in the stroma. Using the stored battery molecules, the plant locks carbon into sugars (glucose). It doesn't need light directly for this stage, which is why it can run during the night!\n\n#### 3. Tailored learning Style: **${lStyle}**\nTo master this concept deeply, focus on the intuitive flow. Let's look at the core analogies below!`;
      analogies = [
        "Solar Power Plants: Chloroplasts are like micro solar panels on a leaf surface, converting raw light into chemical battery modules.",
        "The Sliding Windows: Stomata open during cooler hours to let fresh carbon dioxide in, and release oxygen as fresh air."
      ];
      suggestedPrompts = [
        "How do plants breathe at night when there is no sunlight?",
        "Can we recreate photosynthesis in a laboratory manually?",
        "How does water climb hundreds of feet up to a giant redwood leaf?"
      ];
    } else if (t.toLowerCase().includes("fraction") || t.toLowerCase().includes("math")) {
      content = `### Master Class: Understanding Algebraic Fractions 📐\n\nFractions don't have to be intimidating! Let's deconstruct algebraic fractions and show how variables behave exactly like friendly whole numbers, just wearing top hats!\n\n#### 1. What is an Algebraic Fraction?\nAn algebraic fraction is simply one algebraic expression divided by another. For example:\n$$\\frac{3x + 6}{x^2 - 4}$$\n\n#### 2. The Golden Rule of Simplification\nTo simplify algebraic fractions, you must ALWAYS factor the numerator and the denominator first. Never cross out terms that are added or subtracted!\n* **Factor the Top**: $3x + 6 = 3(x + 2)$\n* **Factor the Bottom**: $x^2 - 4 = (x - 2)(x + 2)$\n* **Cancel Common Factors**: Notice that $(x + 2)$ is present on both top and bottom! We can divide both by $(x+2)$ to get:\n$$\\frac{3}{x - 2}$$\n\n#### 3. Custom Adaptation for **${lStyle}**\nUsing our personalized style, let's conceptualize these fractions not as scary formulas, but as balanced scales. Check out the analogies below!`;
      analogies = [
        "The Twin Scale: A fraction is like a balanced seesaw. If you divide the top weight, you must divide the bottom weight by the same factor to maintain the balance.",
        "The Suitcase Packing: Factoring is like grouping similar clothes together in separate packing cubes before zipping the suitcase."
      ];
      suggestedPrompts = [
        "What happens if the denominator of a fraction becomes zero?",
        "How do we add two algebraic fractions with completely different denominators?",
        "Can you show me a step-by-step example with negative variables?"
      ];
    } else if (t.toLowerCase().includes("reflect") || t.toLowerCase().includes("light")) {
      content = `### Master Class: The Laws of Reflection 🪞\n\nReflection is how we see the world around us. From the shiny screen of your mobile device to the deep waters of a still lake, let's explore how light paths behave with mathematical perfection!\n\n#### 1. The Core Scientific Law\nWhen a light ray strikes a shiny surface, it bounces. This bouncing follows two strict, beautiful rules:\n1. **The Equal Angle Rule**: The **Angle of Incidence** (the incoming ray's angle relative to an imaginary perpendicular line called the 'Normal') is exactly equal to the **Angle of Reflection** (the outgoing ray's angle).\n$$\\theta_i = \\theta_r$$\n2. **The Same Plane Rule**: The incident ray, the reflected ray, and the Normal line all lie in the exact same flat, geometric plane.\n\n#### 2. Virtual vs. Real Images\n* **Virtual Image**: The image you see in a bathroom mirror. The light rays don't actually pass through the image behind the mirror; your brain just traces the straight lines backward.\n* **Real Image**: Can be projected onto a screen because the light rays actually cross and converge at a single physical point (like in a cinema projector).`;
      analogies = [
        "The Laser Bounce: Think of light as a ultra-speedy hockey puck sliding against a perfect ice wall; it rebounds symmetrically.",
        "The Perpendicular Normal: The normal line is like a vertical referee standing right at the point of impact, ensuring both angles play fair."
      ];
      suggestedPrompts = [
        "Why does a mirror reverse our left and right sides but not top and bottom?",
        "How do curved mirrors (like shaving or security mirrors) change image sizes?",
        "What is diffuse reflection and why doesn't paper reflect like a mirror?"
      ];
    } else {
      // Generic high-quality curriculum explanation
      content = `### Master Class: Understanding ${t} 🚀\n\nWelcome back, learner! Let's explore the beautiful, conceptual inner workings of **${t}**.\n\n#### 1. The Core Scientific Premise\nInstead of rote memorization, let's understand the central mechanism. In **${s}**, this concept describes how specific inputs (like variables, forces, or nutrients) interact under strict laws to produce outputs.\n\n#### 2. Conceptual Breakdown\n* **Input Dynamics**: What initiates the process? Be it mathematical coefficients or molecular compounds.\n* **The Mechanism**: What occurs during the transition? How is energy or numeric symmetry conserved?\n* **The Output State**: What is the final balanced state or solution?\n\n#### 3. Adapted for Your Learning Profile\nThis curriculum module has been fully adapted to match your **${lStyle}** preferences and your academic goal: **${goal || "Deep Understanding"}**! Read through the core analogies below to anchor your memory.`;
      
      analogies = [
        `Think of ${t} as a double-sided scale: to make a change on one side, a corresponding structural shift must happen on the other.`,
        `Imagine this concept like gears in a clock: every variable represents a specific gear size. When one turns, the others rotate in perfect mathematical harmony.`
      ];
      
      suggestedPrompts = [
        `Why is ${t} considered a core pillar in ${s}?`,
        "Can you show me a step-by-step practical problem?",
        "What is a common real-world application of this concept?"
      ];
    }

    return {
      content,
      analogies,
      suggestedPrompts
    };
  }

  if (type === "chat") {
    const t = topic || "Syllabus Core";
    const msg = (message || "").toLowerCase();

    let response = "";

    if (msg.includes("hello") || msg.includes("hi")) {
      response = `Hello there! I am Nexora's resilient local tutor. I am here to help you study **${t}** with absolute clarity.\n\nWhat specific part of this concept is on your mind? We can discuss:\n\n1. **Core definitions** and why they make logical sense.\n2. **Practical analogies** to help you visualize the flow.\n3. **Syllabus questions** to prepare you for any upcoming board evaluation.`;
    } else if (msg.includes("why") || msg.includes("how") || msg.includes("reason")) {
      response = `That is an exceptionally thoughtful question! Let's unpack the **how and why** of **${t}**:\n\n* **The Mechanics**: It all boils down to basic inputs and balanced states. If we change one variable, the other variables must adapt to satisfy the conservation of energy or logical balance.\n* **Visualizing the process**: Think of it like water flowing through a funnel. If you pour it too fast, it pools at the top because the narrow pipe limits the rate. This represents a bottleneck.\n\nDoes this help you build an intuitive mental model? Ask me to give you a step-by-step example!`;
    } else if (msg.includes("example") || msg.includes("solve") || msg.includes("math")) {
      response = `Let's work through a clean, step-by-step conceptual example for **${t}**:\n\n**Step 1 (Identify inputs)**: We list our starting values and parameters (e.g. initial coefficients or raw components).\n\n**Step 2 (Apply the core law)**: We construct the balanced equation or map. For instance:\n$$\\text{Input } A + \\text{Input } B \\rightarrow \\text{Output } C$$\n\n**Step 3 (Solve/Verify)**: We simplify the terms by canceling common factors, ensuring the top and bottom or left and right are perfectly identical.\n\nWould you like to try solving a similar conceptual question right now?`;
    } else {
      response = `I hear you! That relates directly to the fundamental principles of **${t}**.\n\nLet's break that down into two simple ideas:\n\n1. **The System Boundary**: Everything we study belongs to a system with inputs, filters, and outputs.\n2. **The Golden Rule**: Nature and mathematics always preserve symmetry. What you do to one side of the equation or cell wall affects the other.\n\nWhat other questions or areas of **${t}** would you like us to simplify together? I'm ready!`;
    }

    return response;
  }

  if (type === "quiz") {
    const t = topic || "Syllabus Core";
    const s = subject || "Science";

    return [
      {
        question: `Which of the following best represents the core, non-rote concept behind ${t}?`,
        options: [
          "Simply memorizing definitions and formulas for the exam.",
          "Understanding how distinct inputs and variables interact inside a balanced system.",
          "Ignoring physical rules and choosing arbitrary answers.",
          "Accepting textbook assertions without checking the physical mechanisms."
        ],
        correctAnswer: 1,
        explanation: `Nexora's core pedagogy focuses on causal mechanisms. Understanding ${t} means understanding the underlying inputs, rules, and outcomes rather than memorizing vocabulary.`
      },
      {
        question: `In standard curriculum boards, what is the main reason we study balanced equations or systems in ${s}?`,
        options: [
          "To satisfy the fundamental conservation laws of nature and logic.",
          "Because standard grading rubrics prefer complex formulas.",
          "To prove that inputs are always completely destroyed during any scientific transition.",
          "To make school tests harder for students."
        ],
        correctAnswer: 0,
        explanation: "Conservation rules (mass, energy, or logical values) represent the absolute ground truths of school board syllabus frameworks."
      },
      {
        question: `When faced with an extremely tricky, abstract formula in ${t}, what is the best first step to build an intuitive mental model?`,
        options: [
          "Write the formula 50 times in your notebook.",
          "Map the formula to a simple, highly relatable real-world analogy.",
          "Skip the chapter entirely and focus on other subjects.",
          "Assume that abstract variables have zero relationship with the physical universe."
        ],
        correctAnswer: 1,
        explanation: "Analogy mapping bridges complex, abstract logical loops into concrete concepts that our brains can retain long-term."
      },
      {
        question: `How does the Normal line behave during reflection or ray tracing?`,
        options: [
          "It lies parallel to the shiny mirror boundary.",
          "It stands perfectly perpendicular (90 degrees) to the boundary surface at the point of incidence.",
          "It constantly rotates to follow the reflected ray.",
          "It disappears when light is diffuse."
        ],
        correctAnswer: 1,
        explanation: "The Normal line is a perpendicular line drawn at 90 degrees to the surface, serving as the anchor line from which incident and reflected angles are measured."
      },
      {
        question: `What is the most effective way to ensure long-term retention of these syllabus topics?`,
        options: [
          "Re-reading the textbook chapter passively multiple times.",
          "Active recall, self-explanation, and testing yourself with conceptual quizzes.",
          "Using flashcards with definitions but never studying the 'why'.",
          "None of the above."
        ],
        correctAnswer: 1,
        explanation: "Active retrieval and explaining 'why' a concept operates is scientifically proven to double memory retention compared to passive reading."
      }
    ];
  }

  return null;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API health endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ 
    status: "ok", 
    time: new Date().toISOString(),
    aiConfigured: !!process.env.GEMINI_API_KEY 
  });
});

// Grounded Global Search Endpoint
app.post("/api/ai/search", async (req: Request, res: Response) => {
  try {
    const { query, grade, board } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const ai = getGeminiClient();
    
    const systemInstruction = `You are Nexora, a world-class AI search assistant for education (Grades 6-10). 
When a student searches for a term or topic, identify the core educational concept and provide a grounded, 
highly engaging summary and a recommendation on how to learn it deeply. 
Always output response in clean JSON conforming to the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `The student is in ${grade || "Grade 8"} (${board || "CBSE"}). They searched for: "${query}".
Explain this topic, recommend a curriculum-aligned title, subject, and prompt for further learning.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "The official academic topic title (e.g., 'Photosynthesis' or 'Quadratic Equations')." },
            subject: { type: Type.STRING, description: "The corresponding school subject (e.g., 'Science', 'Mathematics', 'Social Studies')." },
            summary: { type: Type.STRING, description: "A highly intuitive, brief 2-sentence summary that sparks curiosity." },
            fullExplanation: { type: Type.STRING, description: "An elegant, comprehensive conceptual explanation formatted in markdown with bullet points. Explain 'why' and 'how', not just 'what'." },
            interactivePrompt: { type: Type.STRING, description: "A suggested follow-up learning prompt, e.g., 'Let's construct a molecular diagram' or 'Test me on this topic with visual cards'." }
          },
          required: ["title", "subject", "summary", "fullExplanation", "interactivePrompt"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json({ success: true, result });
  } catch (error: any) {
    console.warn("⚠️ AI Search fallback triggered (Quota/Network). Reason:", error.message || error);
    const result = generateResilientFallback("search", { 
      query: req.body.query, 
      grade: req.body.grade, 
      board: req.body.board 
    });
    res.json({ success: true, result, isFallback: true });
  }
});

// Deep Lesson Generation Endpoint
app.post("/api/ai/explain", async (req: Request, res: Response) => {
  try {
    const { topic, subject, grade, board, language, learningStyle, goal, teachingMode, memory } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    // Call modular, scalable AI Service with built-in cache & formatting
    const result = await AIService.generateLesson({
      topic,
      subject,
      grade,
      board,
      language,
      learningStyle,
      goal,
      teachingMode,
      memory
    });

    res.json({ success: true, result });
  } catch (error: any) {
    console.warn("⚠️ AI Explain fallback triggered (Quota/Network). Reason:", error.message || error);
    const result = generateResilientFallback("explain", { 
      topic: req.body.topic, 
      subject: req.body.subject, 
      grade: req.body.grade, 
      board: req.body.board, 
      language: req.body.language, 
      learningStyle: req.body.learningStyle, 
      goal: req.body.goal,
      teachingMode: req.body.teachingMode
    });
    res.json({ success: true, result, isFallback: true });
  }
});

// Adaptive Interactive Chat/Tutor Endpoint
app.post("/api/ai/chat", async (req: Request, res: Response) => {
  try {
    const { topic, message, history, grade, board, learningStyle, teachingMode, memory } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Call modular, scalable AI Service preserving active session learning context
    const result = await AIService.generateChatResponse({
      topic,
      message,
      history,
      grade,
      board,
      learningStyle,
      teachingMode,
      memory
    });

    res.json({ 
      success: true, 
      response: result.response
    });
  } catch (error: any) {
    console.warn("⚠️ AI Chat fallback triggered (Quota/Network). Reason:", error.message || error);
    const responseText = generateResilientFallback("chat", { 
      topic: req.body.topic, 
      message: req.body.message, 
      history: req.body.history, 
      grade: req.body.grade, 
      board: req.body.board, 
      learningStyle: req.body.learningStyle,
      teachingMode: req.body.teachingMode
    });
    res.json({ success: true, response: responseText, isFallback: true });
  }
});

// Concept Quiz Generation Endpoint
app.post("/api/ai/quiz", async (req: Request, res: Response) => {
  try {
    const { topic, subject, grade, board } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are Nexora's master evaluation engine. 
Generate a beautifully designed conceptual quiz on the topic "${topic}" for a student in ${grade || "Grade 8"} under the ${board || "CBSE"} board.
The quiz MUST consist of exactly 5 multiple choice questions.
Focus on conceptual understanding, applying knowledge, and analyzing scenarios, rather than pure memorization.
Conform strictly to the JSON schema output.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create a conceptual 5-question multiple choice test on the subject "${subject || "Science"}", topic "${topic}". Ensure the options are competitive and explanations are extremely detailed and encouraging.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The conceptual multiple choice question." },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "An array of exactly 4 options."
              },
              correctAnswer: { type: Type.INTEGER, description: "The index (0 to 3) of the correct answer." },
              explanation: { type: Type.STRING, description: "A generous explanation of why this answer is correct, helping the student learn from the question." }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    const quizQuestions = JSON.parse(response.text || "[]");
    res.json({ success: true, quiz: quizQuestions });
  } catch (error: any) {
    console.warn("⚠️ AI Quiz fallback triggered (Quota/Network). Reason:", error.message || error);
    const quizQuestions = generateResilientFallback("quiz", { 
      topic: req.body.topic, 
      subject: req.body.subject, 
      grade: req.body.grade, 
      board: req.body.board 
    });
    res.json({ success: true, quiz: quizQuestions, isFallback: true });
  }
});

// Serve frontend application
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Nexora Server running at http://localhost:${PORT}`);
    console.log(`🌍 Mode: ${process.env.NODE_ENV || "development"}`);
  });
}

startServer();
