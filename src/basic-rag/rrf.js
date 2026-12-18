export function rrf(resultLists, k = 60) {
    const rrfScores = new Map();

    for (const results of resultLists) {
        for (const [index, result] of results.entries()) {
            const payload = result.payload ?? result;
            const rank = index + 1;

            const key = `${payload.filepath}#${payload.paragraph_number}`;
            const score = 1 / (k + rank);

            if (!rrfScores.has(key)) {
                rrfScores.set(key, {
                    payload,
                    score
                });
            } else {
                rrfScores.get(key).score += score;
            }
        }
    }

    // Both retrieval lists have now been processed.
    const rankedResults = [...rrfScores.values()].sort(
        (a, b) => b.score - a.score
    );

    console.table(
        rankedResults.map(({ payload, score }) => ({
            filepath: payload.filepath,
            paragraph: payload.paragraph_number,
            score
        }))
    );

    return rankedResults;
}