function wave(str) {
    return str.split('').reduce((acc, char, index, arr) => {
        if (char === ' ') return acc;
        acc.push(str.slice(0, index) + str[index].toUpperCase()+ str.slice(index + 1));
        return acc;
    }, []);
}
console.log(wave("two words")); // ["Two words", "tWo words", "twO words", "two Words", "two wOrds", "two woRds", "two worDs", "two wordS"];
module.exports = wave;
