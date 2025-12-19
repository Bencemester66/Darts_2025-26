const express = require("express");
const connection = require("./utils/conn");
const printLogs = require("./utils/logger");

const playerRoutes = require("./routes/PlayerRoute");
const matchRoutes = require("./routes/MatchRoute");
const hintRoutes = require("./routes/HintRoute");

const Player = require("./models/Player");
const Match = require("./models/Match");


const cors = require("cors");

const PORT = 1600;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/player", playerRoutes);
app.use("/matches", matchRoutes);
app.use("/hints", hintRoutes);



async function initDatabase() {
    try {
        await connection.sync({alter:true});
        printLogs("success", "Adatbázis inicializálva.");

        /*
        // PLAYER SEED
        const testPlayers = [
            { username: "player_one", color: "red", favorite_darts_player: "Phil Taylor", points: 0, img_url:"e"},
            { username: "player_two", color: "blue", favorite_darts_player: "Michael van Gerwen",points: 0, img_url:"t" },
            { username: "player_three", color: "green", favorite_darts_player: "Raymond van Barneveld",points: 0, img_url:"v" },
            { username: "player_four", color: "yellow", favorite_darts_player: "Gary Anderson",points: 0, img_url:"b" },
            { username: "player_five", color: "black", favorite_darts_player: "Peter Wright",points: 0, img_url:"y" }
        ];

        for (const player of testPlayers) {
            const exists = await Player.findOne({ where: { username: player.username } });
            if (!exists) {
                await Player.create(player);
                printLogs("success", `▶ Player hozzáadva: ${player.username}`);
            }
        }

        // MATCH SEED
        const testMatches = [
            { date: "2024-01-10", op_1: "player_one", op_2: "player_two", result: "3-2", count_180: 4 },
            { date: "2024-01-12", op_1: "player_three", op_2: "player_four", result: "1-3", count_180: 2 },
            { date: "2024-01-15", op_1: "player_five", op_2: "player_one", result: "0-3", count_180: 1 },
            { date: "2024-01-18", op_1: "player_two", op_2: "player_three", result: "3-1", count_180: 5 },
            { date: "2024-01-20", op_1: "player_four", op_2: "player_five", result: "2-3", count_180: 3 }
        ];

        for (const match of testMatches) {
            const exists = await Match.findOne({
                where: { date: match.date, op_1: match.op_1, op_2: match.op_2 }
            });
            if (!exists) {
                await Match.create(match);
                printLogs("success", `▶ Match hozzáadva: ${match.op_1} vs ${match.op_2}`);
            }
        }*/

    } catch (err) {
        printLogs("error", "Hiba az adatbázis inicializálásakor");
        console.error(err);
    }
}

//initDatabase()

app.listen(PORT, (err) => {
    if (!err) {
        console.log("A szerver fut:", PORT);
    } else {
        console.log("Hiba történt a szerver indításakor:", err);
    }
});


module.exports = printLogs