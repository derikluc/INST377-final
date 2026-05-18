# INST377-final
Hypixel tracker app for INST377 final project

App was tested in Chrome, but should work for any browser.


# Docs

## Dependencies
npm install dotenv
npm install express
npm install nodemon
npm install body-parser
npm install @supabase/supabase-js
npm install hypixel-api-reborn

## API

You will need a Hypixel API key which can be requested at from https://developer.hypixel.net/

### GET /home/:username
Pulls player information from the Hypixel API.

Returns {nickname: '', rank: '', level: {…}}
Level returns as an object

### GET /matchmaking
Pulls player information from Supabase database and inserts into table for matchmaking.html

### POST /matchmaking
Posts player information to Supabase database
    
    {
      player_name: playerName,
      level: playerLevel,
      rank: playerRank,
      comment: playerComment,
    }

## Future Work
I wanted to use the skin3d library in order to render player skins in 3d for the player search.
However, I could not get the modules to work no matter what I tried.
Would definitely want to look deeper into this for future developments.