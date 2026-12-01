const contains = function (object, word) {
	let result = false;
	let loopResult;

	Object.values(object).forEach((item) => {
		if (item === word) {
			result = true;
		} else if (typeof item === "object") {
			loopResult = contains(item, word);
			if (loopResult) {
				result = true;
			}
		}
	});

	return result;
};

// Do not edit below this line
module.exports = contains;
