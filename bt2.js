// Mảng ban đầu
const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson"
];

// Hàm yêu cầu bài: chỉ return mảng mới
function getUpperNames(playerNames) {
  return playerNames.map(name => name.toUpperCase());
}

// Hàm kiểm tra (in ra console)
function testFunction() {
  const result = getUpperNames(playerNames);
  console.log(result);
}