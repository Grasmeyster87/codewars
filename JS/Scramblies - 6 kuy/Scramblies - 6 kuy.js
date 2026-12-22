function scramble(str1, str2) {
    const charCount = {};

    for (let i = 0; i < str1.length; i++) {
        const ch = str1[i];
        if (charCount[ch]) {
            charCount[ch]++;
        } else {
            charCount[ch] = 1;
        }
    }
    let canCompose = true;

    for (let i = 0; i < str2.length; i++) {
        const ch = str2[i];

        if (!charCount[ch]) {
            canCompose = false;
            break;
        }
        charCount[ch]--;

        if (charCount[ch] < 0) {
            canCompose = false;
            break;
        }
    }
    return canCompose;
}
module.exports = scramble;
