const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function productAgent(researchOutput) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
You are a senior Product Manager.

Based on this startup research:

${researchOutput}

Create:

# MVP Features

# User Stories

# Recommended Tech Stack

# Development Roadmap

# Potential Challenges

Return in a clean structured format.
`,
  });

  return response.text;
}

module.exports = productAgent;