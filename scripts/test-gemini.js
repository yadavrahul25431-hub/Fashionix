const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function run() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const result = await model.generateContent("Say hello!");
    const response = await result.response;
    console.log("Success! Response:", response.text());
  } catch (error) {
    console.error("Gemini API Error:", error.message);
  }
}

run();
