require("dotenv").config();

const ideaAgent = require("./agents/ideaAgent");
const researchAgent = require("./agents/researchAgent");
const productAgent = require("./agents/productAgent");
const reviewAgent = require("./agents/reviewAgent");

async function main() {
  const userIdea =
    "AI-powered fitness app for college students";

  console.log("Generating idea...");

  const idea = await ideaAgent(userIdea);

  console.log("Researching market...");

  const research = await researchAgent(idea);

  console.log("Building product plan...");

  const product = await productAgent(research);

  console.log(product);

  const review = await reviewAgent(idea,research,product);
  console.log(review);
}

main();