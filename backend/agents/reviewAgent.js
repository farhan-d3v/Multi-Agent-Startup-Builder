const {GoogleGenAI} = require('@google/genai');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function reviewAgent(productOutput) {
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: `
You are an experienced startup investor and product strategist.

Review the following startup analysis.

IDEA ANALYSIS:
${idea}

MARKET RESEARCH:
${research}

PRODUCT PLAN:
${product}

Provide:

# Executive Summary

# Strengths
- List strengths

# Weaknesses
- List weaknesses

# Market Risks
- List risks

# Product Risks
- List risks

# Improvement Suggestions
- List actionable improvements

# Startup Viability Score (1-10)

# Final Recommendation
(Proceed / Pivot / Reconsider)

Be critical and realistic.
`,
});
return response.text;
}

module.exports = reviewAgent;