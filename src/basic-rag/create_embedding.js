// import { GoogleGenAI } from "@google/genai"; 
// import "dotenv/config";

// const ai = new GoogleGenAI({
//         apiKey: process.env.GEMINI_API_KEY,
//     });

   
// export async function createEmbedding(chunks) {
//      const response = await ai.models.embedContent({
//         model: 'gemini-embedding-2',
//         contents: chunks,
//         config: { taskType: 'SEMANTIC_SIMILARITY',outputDimensionality: 1536  },
//     });
//     return response.embeddings.map((embedding) => embedding.values);
// }

import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function createEmbedding(chunks) {
    const embeddings = [];

    for (const chunk of chunks) {
        const response = await ai.models.embedContent({
            model: "gemini-embedding-2",
            contents: chunk,
            config: {
                taskType: "RETRIEVAL_DOCUMENT",
                outputDimensionality: 1536,
            },
        });

        const vector = response.embeddings?.[0]?.values;

        if (!vector || vector.length !== 1536) {
            throw new Error("Invalid embedding returned by Gemini");
        }

        embeddings.push(vector);
    }

    console.log(`Generated ${embeddings.length} embeddings`);

    return embeddings;
}