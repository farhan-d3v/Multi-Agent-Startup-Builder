require("dotenv").config(); 
const DEV_MODE = true; // Set to false in production

const ideaAgent = require("../agents/ideaAgent");
const researchAgent = require("../agents/researchAgent");
const productAgent = require("../agents/productAgent");

async function startupWorkflow(userIdea) {
  const idea = await ideaAgent(userIdea);

  const research = await researchAgent(idea);

  let product = "DEV_MODE is ON - skipping product plan generation";
  let review = "DEV_MODE is ON - skipping review generation";

  if(DEV_MODE) {
    product = await productAgent(research);
    review = await reviewAgent(idea,research,product);
  }

  return {
    idea,
    research,
    product,
    review
  };
}

module.exports = startupWorkflow;