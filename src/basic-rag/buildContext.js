
export function buildContext(chunks) {
    
    return chunks
    .map((chunk,index) => 
        {
            const {text,filepath,paragraph_number} = chunk.payload;
            return `File: ${filepath} - Paragraph ${paragraph_number} - ${text}`;
        }).join("\n\n");
}