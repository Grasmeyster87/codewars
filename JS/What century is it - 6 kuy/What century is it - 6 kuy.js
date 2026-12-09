function whatCentury(year) {
  const century = Math.ceil(Number(year) / 100);
  const lastTwo = century % 100;
  const suffixes = { 1: "st", 2: "nd", 3: "rd" };

  const suffix = lastTwo >= 11 && lastTwo <= 13
    ? "th"
    : suffixes[century % 10] || "th";

  return `${century}${suffix}`;
}
console.log(whatCentury("1234"));
console.log(whatCentury("1999"));
module.exports = whatCentury;