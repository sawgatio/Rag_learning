import { buildContext } from "./buildContext.js";
import { createEmbedding } from "./create_embedding.js";
import { generateResponse } from "./generate_reponse.js";
import { retrieve_BM25 } from "./retrieve_BM25.js";
import { retrievedChunks } from "./retrieved.js";
import { rrf } from "./rrf.js";

const query = "Tell me about Sam  entire educational journey and startup journey ?";

const [embedding ]= await createEmbedding([query]);


// Dense Search <Semantic Search>

// Retrieve keyword search on the embedding of the query

const [vectorChunks, keywordResults] = await Promise.all([
    retrievedChunks(embedding),
    retrieve_BM25(query)
]);

// RRF
const relevantChunks = rrf([vectorChunks, keywordResults], 3);


console.log("Is array:", Array.isArray(relevantChunks));
console.log("Result:", relevantChunks);

const context = buildContext(relevantChunks);
const response = await generateResponse(query, context);

console.log("Response:", response);