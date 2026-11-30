function middle_point(x1, y1, z1, x2, y2, z2, x3, y3, z3) {
  const p = [[x1, y1, z1], [x2, y2, z2], [x3, y3, z3]];

  // Axis with the largest spread (collinear points can't all share it unless identical)
  let axis = 0, best = -1;
  for (let k = 0; k < 3; k++) {
    const a = p[0][k], b = p[1][k], c = p[2][k];
    const range = Math.max(a, b, c) - Math.min(a, b, c);
    if (range > best) { best = range; axis = k; }
  }

  const a = p[0][axis], b = p[1][axis], c = p[2][axis];
  if ((b <= a && a <= c) || (c <= a && a <= b)) return 1;
  if ((a <= b && b <= c) || (c <= b && b <= a)) return 2;
  return 3;
}

/*
function middle_point(x1, y1, z1, x2, y2, z2, x3, y3, z3) {
  const midPos = (...args) =>
    new Set(args).size < 3 ? 0 : args.indexOf([...args].sort((a, b) => a - b)[1]) + 1;
  return midPos(x1, x2, x3) || midPos(y1, y2, y3) || midPos(z1, z2, z3);
}
  */
module.exports = middle_point;