function levenshtein(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, j) => j);

    for (let i = 1; i <= a.length; i++) {
        let diagonal = row[0]; // dp[i - 1][0]
        row[0] = i;

        for (let j = 1; j <= b.length; j++) {
            const above = row[j]; // dp[i - 1][j]
            row[j] = Math.min(
                above + 1, // deletion
                row[j - 1] + 1, // insertion
                diagonal + (a[i - 1] === b[j - 1] ? 0 : 1) // substitution or match
            );
            diagonal = above;
        }
    }
    return row[b.length];
}

module.exports = levenshtein;
