const totalIntegers = function (n) {
	let result = 0;

	if (Number.isInteger(n)) {
		result += 1;
	} else if (n === null) {
		return 0;
	} else if (Array.isArray(n)) {
		for (let j = 0; j < n.length; j++) {
			result += totalIntegers(n[j]);
		}
	} else if (typeof n === "object") {
		for (let i = 0; i < Object.values(n).length; i++) {
			result += totalIntegers(Object.values(n)[i]);
		}
	}
	return result;
};

// Do not edit below this line
module.exports = totalIntegers;
