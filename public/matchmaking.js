const cursor = Cursorly.init({
  cursor: 13
});

cursor.setEffect({
  name: "trail",
  color: "#6750ff",
  density: 1,
  size: [5, 5],
  decay: .8,
});


async function createPlayer() {
    let tempRank;
    let tempLevel;
    
    await fetch(`/home/${document.getElementById('playerName').value}`)
        .then((result) => result.json())
        .then((resultJson) => {
            if(resultJson.rank == null){
                tempRank = 'Non';
            }else{
                tempRank = resultJson.rank;
            }
            tempLevel = resultJson.level.level;
        });

    await fetch ('/matchmaking', {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify({
            player_name: `${document.getElementById('playerName').value}`,
            level: tempLevel,
            rank: tempRank,
            comment: `${document.getElementById('comment').value}`
        })
    })
    await loadPlayers();
}

async function loadPlayers() {
    await fetch ('/matchmaking')
    .then((result) => result.json())
    .then((resultJson) => {
        const table = document.createElement('table');
        table.setAttribute('id', 'playerTable');

        const tableRow = document.createElement('tr');

        const headingUser = document.createElement('th');
        headingUser.innerHTML = 'Username';
        const headingRank = document.createElement('th');
        headingRank.innerHTML = 'Rank';
        const headingLevel = document.createElement('th');
        headingLevel.innerHTML = 'Level';
        const headingComment = document.createElement('th');
        headingComment.innerHTML = 'Comment';
        
        tableRow.appendChild(headingUser);
        tableRow.appendChild(headingRank);
        tableRow.appendChild(headingLevel);
        tableRow.appendChild(headingComment);

        table.appendChild(tableRow);

        resultJson.forEach(player => {
            const entryRow = document.createElement('tr');

            const entryName = document.createElement('td');
            const entryRank = document.createElement('td');
            const entryLevel = document.createElement('td');
            const entryComment = document.createElement('td');

            entryName.innerHTML = player['player_name'];
            entryRank.innerHTML = player['rank'];
            entryLevel.innerHTML = player['level'];
            entryComment.innerHTML = player['comment'];

            entryRow.appendChild(entryName);
            entryRow.appendChild(entryRank);
            entryRow.appendChild(entryLevel);
            entryRow.appendChild(entryComment);

            table.appendChild(entryRow);
        });

        const preExistingTable = document.getElementById('playerTable');
      if (preExistingTable) {
        preExistingTable.remove();
      }

      document.body.appendChild(table);
    })
}