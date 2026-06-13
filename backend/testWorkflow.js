require("dotenv").config();

const ideaAgent = require("./agents/ideaAgent");
const researchAgent = require("./agents/researchAgent");
const productAgent = require("./agents/productAgent");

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
}

main();