
function askForMissingDetails(list) {
  const result = [];

  for (const dev of list) {
    // At most one field is null per developer
    const missing = Object.keys(dev).find((key) => dev[key] === null);

    if (missing !== undefined) {
      dev.question = `Hi, could you please provide your ${missing}.`;
      result.push(dev);
    }
  }

  return result;
}
module.exports = askForMissingDetails;