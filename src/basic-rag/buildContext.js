
export function buildContext(chunks) {
    if (!Array.isArray(chunks)) {
        throw new TypeError(
            `Expected chunks to be an array, received ${typeof chunks}`
        );
    }

    return chunks
        .map((chunk) => {
            const { text, filepath, paragraph_number } = chunk.payload;

            return `File: ${filepath} - Paragraph ${paragraph_number} - ${text}`;
        })
        .join("\n\n");
}