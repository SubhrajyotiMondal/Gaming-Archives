let scores = JSON.parse(localStorage.getItem("top10")) || [];

function render() {
    board.innerHTML = "";

    scores
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .forEach((s, i) => {
            board.innerHTML += `
        <tr>
          <td>${i + 1}</td>
          <td>${s.player}</td>
          <td>${s.game}</td>
          <td>${s.score}</td>
        </tr>`;
        });

    localStorage.setItem("top10", JSON.stringify(scores.slice(0, 10)));
}

function addScore() {
    if (!player.value || !game.value || !score.value) return;

    scores.push({
        player: player.value,
        game: game.value,
        score: parseInt(score.value)
    });

    player.value = "";
    game.value = "";
    score.value = "";

    render();
}

function clearBoard() {
    scores = [];
    localStorage.removeItem("top10");
    render();
}

render();