// Mảng mẫu
const players = [
  "Messi - Forward - 30 - 15 - 34",
  "Ronaldo - Forward - 25 - 10 - 36",
  "Neymar - Forward - 18 - 20 - 34",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Van Dijk - Defender - 5 - 3 - 33"
];

function reportByPosition(players) {

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");

  // Chuyển dữ liệu chuỗi thành object
  const parsed = players.map(p => {
    const [name, position, goals, assists, matches] = p.split(" - ");
    return {
      name,
      position,
      goals: +goals,
      assists: +assists,
      matches: +matches
    };
  });

  // Nhóm theo vị trí
  const grouped = parsed.reduce((acc, player) => {
    if (!acc[player.position]) {
      acc[player.position] = [];
    }
    acc[player.position].push(player);
    return acc;
  }, {});

  // Sắp xếp vị trí theo alphabet
  Object.keys(grouped)
    .sort()
    .forEach(position => {

      const group = grouped[position];

      const totalGoals = group.reduce((sum, p) => sum + p.goals, 0);
      const totalAssists = group.reduce((sum, p) => sum + p.assists, 0);
      const totalMatches = group.reduce((sum, p) => sum + p.matches, 0);
      const totalPerformance = group.reduce((sum, p) => sum + p.goals + p.assists, 0);

      const avgPerMatch = totalMatches === 0
        ? 0
        : (totalPerformance / totalMatches).toFixed(2);

      console.log(`${position}:`);
      console.log(`- Số cầu thủ: ${group.length}`);
      console.log(`- Tổng bàn thắng: ${totalGoals}`);
      console.log(`- Tổng kiến tạo: ${totalAssists}`);
      console.log(`- Tổng số trận: ${totalMatches}`);
      console.log(`- Trung bình hiệu suất/trận: ${avgPerMatch}\n`);
    });

  console.log("------------------------");

  // Tổng bàn thắng toàn đội
  const totalTeamGoals = parsed.reduce((sum, p) => sum + p.goals, 0);
  console.log(`Tổng bàn thắng toàn đội : ${totalTeamGoals}`);
}

// Gọi từ HTML
function handleReport() {
  reportByPosition(players);
}