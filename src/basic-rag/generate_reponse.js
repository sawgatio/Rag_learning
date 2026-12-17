import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
     apiKey: process.env.GEMINI_API_KEY,
});


export async function generateResponse(query, context) {

    const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash',
    contents: `
        Question: ${query}

            Context:
            ${context}
    `,
    config: {
      systemInstruction: `You are a helpful assistant that provides answers based on the provided context. If the answer is not present in the context, respond with the knowledege based "doesn\ t" have answer available.
      Always give information about the file and paragraphs where the answer lies.
      DO NOT ANSWER QUESTIONS THAT ARE NOT RELATED TO THE CONTEXT.
      Write the answer in a concise and clear manner with plain english.
      `,
      temperature: 0.5,
    }, 
  });

  console.log(response.text);
  return response.text;
}