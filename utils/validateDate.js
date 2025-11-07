// helper to check ISO date format YYYY-MM-DD
function isISODate(dateStr) {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

module.exports = { isISODate };
