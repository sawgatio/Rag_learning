import { chunk_text } from "./chunk.js";
import { DOCUMENTS_PATH } from "./config.js";
import { load_documents } from "./loadDocument.js";
import { tokenize } from "./tokenize.js";


export async function retrieve_BM25(query){
    const chunks = [];
    for(const filePath of DOCUMENTS_PATH){
        const paragraph = chunk_text(await load_documents(filePath));
            for(const [index, text] of paragraph.entries()){
                chunks.push({
                    payload: {
                        filepath: filePath,
                        text: text,
                        paragraph_number: index + 1,
                    },
                    tokens: tokenize(text),
                })
            }
        }
    
        const queryTerms = [...new Set(tokenize(query))];
        const N = chunks.length;
        const termFrequencies = queryTerms.map(term => {
            const df = chunks.filter((chunk) => chunk.tokens.includes(term)).length;
            const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
            return {term, idf};
        });
        
        const k1 = 1.2;
        const b = 0.75;
        const totalChunks = chunks.reduce((sum, chunk) => sum + chunk.tokens.length, 0);
        const avgdl = totalChunks / chunks.length;

       const scoredChunks = chunks.map(({payload, tokens})=> {
            let score = 0;
            const dl = tokens.length;

            for(const {term, idf} of termFrequencies){
                const tf = tokens.filter(token => token === term).length;
                if(tf === 0) continue;
                const numerator = tf * (k1 + 1);
                const denominator = tf + k1 * (1 - b + b * (dl / avgdl));
                score += idf * (numerator / denominator);
            }
            return {...payload, score};
        })
        
        return scoredChunks
            .filter(({score}) => score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
}




console.log(await retrieve_BM25("Lowell High School"));