function degree(p) {
    let values = [];
    for (let x = -6; x <= 6; x++) values.push(p(x));

    let result = 0;
    while (values.some(v => v !== values[0])) {
        values = values.slice(1).map((v, i) => v - values[i]);
        result++;
    }

    return result;
}

module.exports = degree;