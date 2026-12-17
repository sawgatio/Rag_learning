import { chunk_text } from "./chunk.js";
import { createEmbedding } from "./create_embedding.js";
import { load_documents }from "./loadDocument.js";
import { storeEmbeddings } from "./storeEmbeddings.js";




// await indexDocuments("src/docs/Dario.txt");
await indexDocuments("src/docs/Elon.txt");
await indexDocuments("src/docs/sam.txt");

async function  indexDocuments(filePath) {

    const data = await load_documents(filePath);
    const chunk =  chunk_text(data);


    const embedding = await createEmbedding(chunk);

    await storeEmbeddings(filePath,chunk,embedding);

}


