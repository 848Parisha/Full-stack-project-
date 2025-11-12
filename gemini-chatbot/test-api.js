// Quick test script to check available models
const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = "AIzaSyB7GwmAdXjxAJQnaTYVfOtXunk_6hghDpU";
const genAI = new GoogleGenerativeAI(apiKey);

async function testModels() {
  const models = [
    "gemini-pro",
    "gemini-1.5-pro",
    "gemini-1.5-flash",
    "gemini-1.5-flash-latest",
    "models/gemini-pro",
    "models/gemini-1.5-flash"
  ];

  for (const modelName of models) {
    try {
      console.log(`\nTrying model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("Say hi");
      const response = result.response;
      const text = response.text();
      console.log(`✅ SUCCESS with ${modelName}: ${text}`);
      break;
    } catch (error) {
      console.log(`❌ Failed with ${modelName}: ${error.message.substring(0, 100)}`);
    }
  }
}

testModels();
