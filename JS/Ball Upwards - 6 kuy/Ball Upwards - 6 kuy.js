function maxBall(v0) {
    if (v0 == 0) return 0;
    v0 = v0 * 1000 / 3600;
    let t = 0;
    let h = 0;
    const g = 9.81;
    let hMax = 0;
    let tMax = 0;
    while (h >= 0) {
        h = v0 * t - 0.5 * g * t * t;
        if (h > hMax) {
            hMax = h;
            tMax = t;
        }
        t = t + 0.1;
    }
    return Math.round(tMax * 10);;
}
console.log(maxBall(85), 24);
module.exports = maxBall;
