require("dotenv").config(); 

const ideaAgent = require("../agents/ideaAgent");
const researchAgent = require("../agents/researchAgent");
const productAgent = require("../agents/productAgent");

async function startupWorkflow(userIdea) {
  const idea = await ideaAgent(userIdea);

  const research = await researchAgent(idea);
 const product = await productAgent(research);

  return {
    idea,
    research,
    product
  };
}

module.exports = startupWorkflow;