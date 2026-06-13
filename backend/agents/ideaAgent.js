const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function ideaAgent(startupIdea) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
      You are a startup consultant.

      Analyze this startup idea:

      ${startupIdea}

      Return ONLY in this format:
      
# Startup Name

# Problem

# Solution

# Target Audience

# Revenue Model

# MVP Features
- Feature 1
- Feature 2
- Feature 3

# Challenges

# Success Score (1-10)
`,
});

  return response.text;
}

module.exports = ideaAgent;