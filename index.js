// Expected result : [[1, 3, 5, 7, 9], [2, 4, 6, 8, 10]]
// Direction : Return nested array first is odd value and second is even array from the array number
const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function result(number) {
  const oddNumber = [];
  const evenNumber = [];

  for (let i = 0; i < number.length; i++) {
    if (i % 2 == 0) {
      return number.push(evenNumber);
    } else {
      return number.push(oddNumber);
    }
  }

  console.log[(oddNumber, evenNumber)];
}

console.log(result(number));
