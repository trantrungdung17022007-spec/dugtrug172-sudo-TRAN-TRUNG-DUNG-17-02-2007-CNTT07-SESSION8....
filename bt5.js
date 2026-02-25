// Mảng mẫu
const players = [
  "Messi - Forward - 30 - 10",
  "Ronaldo - Forward - 28 - 12",
  "Neymar - Forward - 25 - 13",
  "De Bruyne - Midfielder - 15 - 18",
  "Kante - Midfielder - 5 - 6",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1"
];

function reportTopPerformers(minPerformance, players) {

  // Pipeline xử lý
  const filteredPlayers = players
    .map(player => {
      const parts = player.split(" - ");
      const name = parts[0];
      const goals = parseInt(parts[2]);
      const assists = parseInt(parts[3]);
      const performance = goals + assists;

      return { name, performance };
    })
    .filter(player => player.performance >= minPerformance);

  // In báo cáo từng người
  filteredPlayers
    .map(player => `${player.name}: ${player.performance}`)
    .forEach(line => console.log(line));

  // Tính tổng hiệu suất
  const totalPerformance = filteredPlayers
    .reduce((sum, player) => sum + player.performance, 0);

  console.log(`Tổng hiệu suất: ${totalPerformance}`);

  return totalPerformance;
}

// Hàm gọi từ HTML
function handleReport() {
  const min = parseInt(document.getElementById("minPerformance").value);
  reportTopPerformers(min, players);
}