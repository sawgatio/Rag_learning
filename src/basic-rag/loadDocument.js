import { readFile } from "node:fs/promises";


export async function load_documents(filePath) {
    return await readFile(filePath, "utf-8");
}