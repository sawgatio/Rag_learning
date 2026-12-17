import { QdrantClient } from "@qdrant/js-client-rest";
import { randomUUID } from "node:crypto";
import "dotenv/config";

const client = new QdrantClient({
    url: process.env.QDRANT_ENDPOINT,
    apiKey: process.env.QDRANT_API_KEY,
});

const COLLECTION = "people";
const VECTOR_SIZE = 1536;

// Create collection only if it doesn't exist.
const exists = await client.collectionExists(COLLECTION);

if (!exists.exists) {
    await client.createCollection(COLLECTION, {
        vectors: {
            size: VECTOR_SIZE,
            distance: "Cosine",
        },
    });

    console.log("Collection created.");
}

export async function storeEmbeddings(filepath, chunks, embeddings) {

    if (chunks.length !== embeddings.length) {
        throw new Error(
            `Mismatch: ${chunks.length} chunks, ${embeddings.length} embeddings`
        );
    }

    const points = chunks.map((chunk, index) => {
        const vector = embeddings[index];

        if (!Array.isArray(vector)) {
            throw new Error(`Vector missing at index ${index}`);
        }

        if (vector.length !== VECTOR_SIZE) {
            throw new Error(
                `Invalid vector dimensions at index ${index}: ${vector.length}`
            );
        }

        return {
            id: randomUUID(),
            vector,
            payload: {
                filepath,
                text: chunk,
                paragraph_number: index + 1,
            },
        };
    });

    const result = await client.upsert(COLLECTION, {
        wait: true,
        points,
    });

    console.log("Qdrant upsert:", result);

    return result;
}

