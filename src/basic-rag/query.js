import { buildContext } from "./buildContext.js";
import { createEmbedding } from "./create_embedding.js";
import { generateResponse } from "./generate_reponse.js";
import { retrievedChunks } from "./retrieved.js";

const query = "Tell me about his entire educational journey and startup journey ?";

const [embedding ]= await createEmbedding([query]);


// Dense Search <Semantic Search>
const relevantChunks = await retrievedChunks(embedding);

// Retrieve keyword search on the embedding of the query


// RRF

const context = buildContext(relevantChunks);
const response = await generateResponse(query, context);

console.log("Response:", response);