// Mảng cầu thủ
const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper"
];

// Hàm hiển thị danh sách
function displayPlayers(players) {
  players.forEach(function(player) {
    console.log(player);
  });
}