const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function researchAgent(ideaOutput) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
You are a market research expert.

Analyze this startup concept:

${ideaOutput}

Provide:

1. Competitors
2. Market Opportunities
3. Risks
4. Unique Selling Points
`,
  });

  return response.text;
}

module.exports = researchAgent;