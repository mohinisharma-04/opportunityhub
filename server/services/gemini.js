const { GoogleGenAI } = require("@google/genai");

const generateJSON = async (prompt, responseSchema) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL,
    contents: prompt,
    config: { responseMimeType: "application/json", responseSchema },
  });
  return JSON.parse(response.text);
};

module.exports = { generateJSON };
