const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');

const { Client, Errors } = require('hypixel-api-reborn');
const hyp_key = process.env.HYPIXEL_KEY;
const hypixel = new Client(hyp_key);

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

//default page to home
app.get('/', (req, res) => {
  res.sendFile('public/home.html', { root: __dirname });
});

//fetch for the username search on homepage
app.get('/home/:username', async (req, res) => {
  console.log('Attempting username search');

  const username = req.params.username;

  try {
        const player = await hypixel.getPlayer(username);
        
        return res.json({
            nickname: player.nickname,
            rank: player.rank,
            level: player.level
        });

    } catch (e) {        
        if (e.message === Errors.PLAYER_DOES_NOT_EXIST) {
            console.log('Player does not exist!');
            return res.status(500).json({error: 'Player does not exist!'});
        } 
    }
});

app.get('/matchmaking', async (req, res) => {
  console.log('Attempting to select all players in matchmaking');

  const { data, error } = await supabase.from('players').select();

  if (error) {
    console.log(`Error: ${error}`);
    res.statusCode = 500;
    res.send(error);
  } else {
    console.log('Recieved Data:', data.length);
    res.json(data);
  }
});

app.post('/matchmaking', async (req, res) => {
  console.log('Adding Player');

  const playerName = req.body.player_name;
  const playerLevel = req.body.level;
  const playerRank = req.body.rank;
  const playerComment = req.body.comment;

  const { data, error } = await supabase
    .from('players')
    .insert({
      player_name: playerName,
      level: playerLevel,
      rank: playerRank,
      comment: playerComment,
    })
    .select();

  if (error) {
    console.log(`Error: ${error}`);
    res.statusCode = 500;
    res.send(error);
  } else {
    res.json(data);
  }

})

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
