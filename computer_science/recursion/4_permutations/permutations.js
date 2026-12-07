const permutations = function (arr) {
	let answerArr = [];
	if (arr.length === 1 || arr.length === 0) {
		return [arr];
	} else {
		for (let i = 0; i < arr.length; i++) {
			let newArr = arr.filter((item, index) => {
				return index !== i;
			});
			let smallArr;
			smallArr = permutations(newArr);
			for (let j = 0; j < smallArr.length; j++) {
				const element = smallArr[j];
				answerArr.push([arr[i], ...smallArr[j]]);
			}
		}
	}
	return answerArr;
};

// Do not edit below this line
module.exports = permutations;

const answer = permutations([1, 2, 3]);
console.log(answer);
