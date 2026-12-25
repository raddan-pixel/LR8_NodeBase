
function sortStringsIgnoreSpaces(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Ожидается массив строк');
  }

  return [...arr].sort((a, b) => {
    const cleanA = String(a).replace(/\s+/g, '').toLowerCase();
    const cleanB = String(b).replace(/\s+/g, '').toLowerCase();

    if (cleanA < cleanB) return -1;
    if (cleanA > cleanB) return 1;
    return 0;
  });
}

module.exports = { sortStringsIgnoreSpaces };