const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });
const fs = require('fs');

async function run() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    
    // Create a dummy 1x1 transparent PNG base64
    const base64Data = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
    const mimeType = "image/png";

    const prompt = `Analyze this clothing item. Return ONLY a valid JSON object.`;
    const imageParts = [
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      }
    ];

    console.log("Sending request to Gemini...");
    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    console.log("Success! Response:", response.text());
  } catch (error) {
    console.error("Gemini API Error:");
    console.error(error);
  }
}

run();
