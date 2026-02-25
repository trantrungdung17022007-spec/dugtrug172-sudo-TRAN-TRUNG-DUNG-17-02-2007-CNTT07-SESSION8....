// Mảng ban đầu
const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper"
];

// Hàm yêu cầu bài: chỉ return mảng mới
function filterPlayersByPosition(position, players) {
  return players.filter(player => {
    const playerPosition = player.split(" - ")[1];
    return playerPosition === position;
  });
}

// Hàm xử lý hiển thị (không ảnh hưởng yêu cầu bài)
function handleFilter() {
  const position = document.getElementById("positionInput").value;
  const filtered = filterPlayersByPosition(position, players);

  const result = document.getElementById("result");
  result.innerHTML = "";

  filtered.forEach(player => {
    const li = document.createElement("li");
    li.textContent = player;
    result.appendChild(li);
  });
}