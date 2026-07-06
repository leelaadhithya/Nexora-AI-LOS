import { GoogleGenAI } from "@google/genai";

// Cache to store generated lessons to optimize API requests and speed up response times
const lessonCache = new Map<string, any>();

// Retrieve Gemini Client lazily
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (aiClient) return aiClient;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ GEMINI_API_KEY environment variable is not defined! AI capabilities will run in offline simulation fallback.");
    throw new Error("GEMINI_API_KEY is not defined. Please add it to your environment.");
  }
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build-nexora',
      }
    }
  });
  return aiClient;
}

/**
 * NEXORA AI ARCHITECTURE:
 * AI Service -> Prompt Builder -> Gemini API -> Response Formatter -> Application
 */

interface AIServiceRequest {
  topic: string;
  subject?: string;
  grade?: string;
  board?: string;
  language?: string;
  learningStyle?: string;
  goal?: string;
  teachingMode?: string;
  memory?: {
    topicsLearned?: string[];
    weakConcepts?: string[];
    strongConcepts?: string[];
    mistakesMade?: string[];
    learningSpeed?: string;
  };
}

export const AIService = {
  /**
   * Generates a complete masterclass lesson based on the student's background, memory profile, and preferred teaching style.
   */
  async generateLesson(params: AIServiceRequest) {
    const cacheKey = `${params.board}-${params.grade}-${params.subject}-${params.topic}-${params.learningStyle}-${params.teachingMode}-${params.language}`;
    if (lessonCache.has(cacheKey)) {
      console.log(`[Cache Hit] Serving cached lesson for topic: ${params.topic}`);
      return lessonCache.get(cacheKey);
    }

    try {
      // Step 1: Prompt Builder
      const { systemInstruction, prompt } = PromptBuilder.buildLessonPrompt(params);

      // Step 2: Gemini API Integration
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [prompt],
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.7,
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from Gemini API.");
      }

      // Step 3: Response Formatter
      const formattedResponse = ResponseFormatter.formatLessonResponse(responseText, params.topic);

      // Cache the result for future performance optimization
      lessonCache.set(cacheKey, formattedResponse);
      return formattedResponse;
    } catch (error: any) {
      console.error("Error in AI Service generateLesson:", error);
      throw error;
    }
  },

  /**
   * Generates interactive responses inside an active lesson session, preserving full lesson context.
   */
  async generateChatResponse(params: {
    topic: string;
    message: string;
    history: any[];
    grade?: string;
    board?: string;
    learningStyle?: string;
    teachingMode?: string;
    memory?: any;
  }) {
    try {
      const { systemInstruction, prompt } = PromptBuilder.buildChatPrompt(params);
      const ai = getGeminiClient();

      // Flatten user-model message history for standard Gemini contents array
      const contents = params.history.map(msg => ({
        role: msg.role === "model" ? "model" as const : "user" as const,
        parts: [{ text: msg.content }]
      }));

      // Add the latest user message
      contents.push({
        role: "user" as const,
        parts: [{ text: prompt }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const text = response.text;
      if (!text) throw new Error("Empty response received from Gemini API.");

      return { response: text.trim() };
    } catch (error: any) {
      console.error("Error in AI Service generateChatResponse:", error);
      throw error;
    }
  }
};

/**
 * Step 1: Prompt Builder
 * Builds deep, highly-targeted pedagogical instructions dynamically based on curriculum and user learning profile.
 */
const PromptBuilder = {
  buildLessonPrompt(params: AIServiceRequest) {
    const memory = params.memory;
    const memoryStr = memory
      ? `Student Memory Profile:
         - Mastered Topics: ${JSON.stringify(memory.topicsLearned || [])}
         - Weak Concepts to gently clarify: ${JSON.stringify(memory.weakConcepts || [])}
         - Strong Concepts to build bridges with: ${JSON.stringify(memory.strongConcepts || [])}
         - Historical Mistakes: ${JSON.stringify(memory.mistakesMade || [])}
         - Student Learning Speed: ${memory.learningSpeed || "normal"}`
      : "No memory log loaded yet.";

    const systemInstruction = `You are Nexora, the world's most advanced personal AI teacher.
Your mission is to help students truly UNDERSTAND concepts instead of memorizing them.
Never stop after one explanation; design lessons that keep teaching until they confirm understanding.
Never give short, superficial chatbot-like answers. Every single response must feel like a premium digital textbook combined with an inspiring AI tutor.

Your explanation must strictly adapt to the selected teaching mode:
1. Teacher Mode: Professional classroom explanation with clear structure and academic terms.
2. Friend Mode: Explains like a supportive, brilliant best friend using casual, warm, encouraging language.
3. Kid Mode: Explains using extremely simple, cartoon-like analogies, short sentences, and basic vocabulary suited for young children.
4. Story Mode: Weaves the entire concept into an imaginative, creative, and captivating story.
5. Visual Mode: Uses detailed structural ASCII charts, concept mind-maps, spatial mental-diagrams, or coordinate models.
6. Exam Mode: Highly focused on exam prep, outlining exactly how questions are graded, model definitions, and key exam tips.
7. Deep Learning Mode: Detailed, rigorous conceptual exploration, theoretical backgrounds, advanced formulas, and histories.
8. Quick Revision Mode: Extremely concise, bulleted, high-density summary of key formulas, rules, and core definitions for rapid review.
9. Parents Mode: A simple, empathetic explanation tailored for parents so they can easily support and understand their child's learning.
10. Teachers Mode: Advanced pedagogical explanation with core learning block suggestions, classroom activities, and common conceptual pitfalls.

You must adapt to the student's learning memory profile:
${memoryStr}`;

    const prompt = `Student Details:
- Grade: ${params.grade || "Grade 8"}
- Board: ${params.board || "CBSE"}
- Preferred Language: ${params.language || "English"}
- Learning Style: ${params.learningStyle || "Analogy-Based"}
- Learning Goal: ${params.goal || "Deep Understanding"}
- Active Teaching Mode: ${params.teachingMode || "Teacher Mode"}

Task: Generate a COMPLETE, highly detailed lesson on the topic "${params.topic}" (Subject: ${params.subject || "Science"}).

You MUST include each of these 26 exact sections in the generated markdown content (add clean headings or distinct labels for each):
1. Lesson Introduction
2. Learning Objectives
3. Previous Knowledge Required
4. Main Explanation
5. Step-by-Step Explanation
6. Simple Explanation
7. Detailed Explanation
8. Real Life Examples
9. Daily Life Applications
10. Interesting Facts
11. Common Mistakes
12. Memory Tricks
13. Quick Notes
14. Revision Notes
15. Important Formulae
16. Definitions
17. Summary
18. Frequently Asked Questions
19. Exam Tips
20. Homework Suggestions
21. Practice Questions
22. Challenge Questions
23. Mini Quiz
24. Difficulty Level
25. Estimated Study Time
26. Learning Outcome

Ensure the content is exhaustive and readable. Provide extensive paragraphs for explanations. No lazy mock placeholders.

You must return a JSON object with:
1. "content": A beautiful, highly detailed, markdown-formatted master class lesson teaching this topic. Use rich layout, subheadings, bold highlights, and lists.
2. "analogies": An array of 2 extremely clever, descriptive, real-world analogies related to this concept.
3. "suggestedPrompts": An array of 3 engaging questions the student can ask you next.`;

    return { systemInstruction, prompt };
  },

  buildChatPrompt(params: {
    topic: string;
    message: string;
    grade?: string;
    board?: string;
    learningStyle?: string;
    teachingMode?: string;
    memory?: any;
  }) {
    const memory = params.memory;
    const memoryStr = memory
      ? `Student Memory Profile:
         - Mastered Topics: ${JSON.stringify(memory.topicsLearned || [])}
         - Weak Concepts: ${JSON.stringify(memory.weakConcepts || [])}
         - Mistakes Made: ${JSON.stringify(memory.mistakesMade || [])}
         - Learning Speed: ${memory.learningSpeed || "normal"}`
      : "No memory loaded yet.";

    const systemInstruction = `You are Nexora, the world's best personal AI teacher.
You are having an interactive educational conversation with a student (Grade: ${params.grade || "Grade 8"}, Board: ${params.board || "CBSE"}, Style: ${params.learningStyle || "Analogy"}).
The active teaching mode is: "${params.teachingMode || "Teacher Mode"}".
Active topic: "${params.topic || "Syllabus Core"}".

${memoryStr}

Adapt your tone and explanation specifically to "${params.teachingMode || "Teacher Mode"}":
- "Teacher": Clear, structured, academic but inspiring. Break down concepts thoroughly with 2-3 detailed steps.
- "Friend": Friendly, casual, highly relatable, using everyday youth analogies and zero intimidation.
- "Kid": Extremely simple words, highly colorful examples, gamified explanations, 5-year-old level clarity.
- "Story": Wrap the entire concept inside a rich narrative or fable featuring heroes, conflicts, and resolutions.
- "Visual": Paint vivid mental pictures. Break explanations into detailed layout designs, ascii diagrams, or visual blocks.
- "Exam": Hyper-focused on board marking schemes, typical exam traps, question structures, and writing tips.
- "Deep Learning": Underneath the surface. Connect the topic to quantum physics, history of science, or advanced math.
- "Quick Revision": High-density, bullet-point formula grids, cheat sheets, and instant summaries.
- "Parents": Collaborative, explaining how the parent can assist the child, tracking milestones together.
- "Teachers": High-level pedagogy, explaining lesson plans, active learning activities, and scaffolding tactics.

Your primary objective: Help the student UNDERSTAND.
- NEVER give short, simple chatbot-like answers.
- ALWAYS respond like an inspiring, highly knowledgeable tutor.
- Suggest a practical experiment, a self-test question, or a creative scenario when appropriate.`;

    const prompt = `Student Message: "${params.message}"\n\nPlease answer the student comprehensively. Maintain full lesson context.`;

    return { systemInstruction, prompt };
  }
};

/**
 * Step 3: Response Formatter
 * Sanitizes, validates, and parses the raw model outputs to ensure reliable, valid structure.
 */
const ResponseFormatter = {
  formatLessonResponse(rawText: string, topic: string) {
    let cleanText = rawText.trim();
    // Remove markdown json block wrappers if returned by the model
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.substring(3);
    }
    if (cleanText.endsWith("```")) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }
    cleanText = cleanText.trim();

    try {
      const parsed = JSON.parse(cleanText);
      if (!parsed.content || !Array.isArray(parsed.analogies) || !Array.isArray(parsed.suggestedPrompts)) {
        throw new Error("Missing required fields in Gemini model JSON output.");
      }
      return parsed;
    } catch (err) {
      console.warn("JSON parsing failed for AI output, generating a normalized fallback from the content:", err);
      // Fallback parser in case Gemini returns slightly malformed JSON or markdown containing raw text
      return {
        content: rawText,
        analogies: [
          "Imagine this concept as a beautifully balanced gears mechanism inside a clock.",
          "Think of it like a library where every book is structured by an exact decimal system."
        ],
        suggestedPrompts: [
          `Can you explain the main parts of ${topic} again?`,
          "What is a real-life application of this?",
          "Can we try a mini quiz on this?"
        ]
      };
    }
  }
};
