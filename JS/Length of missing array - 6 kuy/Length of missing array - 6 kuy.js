function getLengthOfMissingArray(arrayOfArrays) {
    if (!arrayOfArrays?.length) return 0;

    const lengths = [];
    for (const arr of arrayOfArrays) {
        // null or empty inner array
        if (!arr?.length) return 0;
        lengths.push(arr.length);
    }
    lengths.sort((a, b) => a - b);

    for (let i = 1; i < lengths.length; i++) {
        const expected = lengths[0] + i;
        if (lengths[i] !== expected) return expected;
    }
    return 0;
}

module.exports = getLengthOfMissingArray;
