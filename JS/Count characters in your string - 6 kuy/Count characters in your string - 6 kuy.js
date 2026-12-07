function count(string) {
    if (string.length === 0) {
        return {};
    }
    const charCount = {};
    for (let i = 0; i < string.length; i++) {
        const char = string[i];
        charCount[char] = (charCount[char] || 0) + 1;
    }
    return charCount;
}
module.exports = count;