function averageString(str) {
    const wordsToNumbers = {
        "zero": 0,
        "one": 1,
        "two": 2,
        "three": 3,
        "four": 4,
        "five": 5,
        "six": 6,
        "seven": 7,
        "eight": 8,
        "nine": 9
    };
    
    let numbers = str.split(' ').map(word => wordsToNumbers[word]);

    if (numbers.includes(undefined)) {
        return "n/a";
    }

    let sum = numbers.reduce((acc, num) => acc + num, 0);
    let average = Math.floor(sum / numbers.length);

    for (let [word, number] of Object.entries(wordsToNumbers)) {
        if (number === average) {
            return word;
        }
    }

    return "n/a";
}
module.exports = averageString;