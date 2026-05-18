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


async function searchPlayer() {
    const card = document.getElementById('playerCard');
    const playerName = document.getElementById('playerName').value;
    const playerSkin = document.getElementById('resultSkin');
    
    card.style.display = "none";

    //fetch from 
    await fetch(`/home/${playerName}`)
        .then((result) => result.json())
        .then((resultJson) => {
            console.log(resultJson);

            document.getElementById('resultUser').innerHTML = resultJson.nickname;
            if(resultJson.rank == null){
                document.getElementById('resultRank').innerHTML = 'Non';
            }else{
                document.getElementById('resultRank').innerHTML = resultJson.rank;
            }
            
            document.getElementById('resultLevel').innerHTML = resultJson.level.level;
            playerSkin.src = `https://identicraft.js.org/body/${playerName}/250.png`;
            card.style.display = "block";
            playerSkin.style.display = "block";
        });
}

window.searchPlayer = searchPlayer;