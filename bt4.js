// Mảng ban đầu
const players = [
  "Messi - Forward - 30",
  "Ronaldo - Forward - 28",
  "Neymar - Forward - 20",
  "De Bruyne - Midfielder - 15",
  "Kante - Midfielder - 5",
  "Van Dijk - Defender - 8",
  "Alisson - Goalkeeper - 0"
];

// Hàm yêu cầu bài (chỉ return, không in console)
function getReversedNames(players) {
  return players
    .map(player => player.split(" - ")[0]) // Lấy tên
    .reverse(); // Đảo ngược thứ tự
}

// Hàm hiển thị ra màn hình (không ảnh hưởng yêu cầu bài)
function handleReverse() {
  const reversedNames = getReversedNames(players);

  const result = document.getElementById("result");
  result.innerHTML = "";

  reversedNames.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    result.appendChild(li);
  });
}