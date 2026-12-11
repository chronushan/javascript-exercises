const pascal = function (n) {
	if (n == 1) {
		return [1];
	} else {
		let prev = pascal(n - 1);
		let newRow = [1];
		for (let i = 0; i < prev.length - 1; i++) {
			const sum = prev[i] + prev[i + 1];
			newRow.push(sum);
		}
		newRow.push(1);
		return newRow;
	}
};

// Do not edit below this line
module.exports = pascal;

pascal(3);
