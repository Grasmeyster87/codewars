function encrypt(text, n) {
    if (text === null || text === '' || n <= 0) {
        return text;
    }
    for (let k = 0; k < n; k++) {
        let odd = '';
        let even = '';
        for (let i = 0; i < text.length; i++) {
            if (i % 2) odd += text[i];
            else even += text[i];
        }
        text = odd + even; // next round works on the previous result
    }
    return text;
}

function decrypt(encryptedText, n) {
    if (encryptedText === null || encryptedText === '' || n <= 0) {
        return encryptedText;
    }

    const len = encryptedText.length;
    const half = Math.floor(len / 2); // count of odd indices in the original

    for (let k = 0; k < n; k++) {
        const odd = encryptedText.slice(0, half); // originally at 1, 3, 5...
        const even = encryptedText.slice(half); // originally at 0, 2, 4...
        let result = '';
        for (let i = 0; i < len; i++) {
            result += i % 2 ? odd[(i - 1) / 2] : even[i / 2];
        }
        encryptedText = result;
    }
    return encryptedText;
}
module.exports = { encrypt, decrypt };
