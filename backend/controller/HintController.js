// controllers/hintController.js
const Hint = require("../models/Hint");
const Match = require("../models/Match");
const Player = require("../models/Player");
const printLogs = require("../utils/logger");

const hintController = {
  async getAll(req, res) {
    try {
      const hints = await Hint.findAll();
      printLogs("success", `Összes hint lekérve → darab: ${hints.length}`);
      return res.status(200).json(hints);
    } catch (err) {
      printLogs("error", `getAll hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const hint = await Hint.findByPk(id);

      if (!hint) {
        printLogs("warn", `getById: nincs ilyen hint → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen hint." });
      }

      printLogs("success", `Hint lekérve → id: ${id}`);
      return res.status(200).json(hint);
    } catch (err) {
      printLogs("error", `getById hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },

  async create(req, res) {
    try {
      let { match_id, player_username, winner_op, count_180 } = req.body;

      // Kötelező mezők ellenőrzése
      if (
        !match_id ||
        !player_username ||
        !winner_op ||
        count_180 === undefined
      ) {
        printLogs("warn", "create: hiányzó mezők");
        return res.status(400).json({ error: "Hiányzó kötelező mező." });
      }

      // Típuskonverzió a biztonság kedvéért
      count_180 = Number(count_180);

      // Match lekérdezése
      const match = await Match.findByPk(match_id);
      if (!match) {
        printLogs("warn", `Nincs ilyen meccs → id: ${match_id}`);
        return res.status(404).json({ error: "Nincs ilyen meccs." });
      }

      // Pontszám számítása
      let points_from_winner = 0;
      let points_from_180 = 0;

      const [leftScoreStr, rightScoreStr] = match.result.split("-"); // pl "3-2"
      const leftScore = Number(leftScoreStr);
      const rightScore = Number(rightScoreStr);

      // Nyertes meghatározása
      let actual_winner = leftScore > rightScore ? match.op_1 : match.op_2;

      if (winner_op === actual_winner) points_from_winner = 1;
      if (count_180 === match.count_180) points_from_180 = 1;

      const totalPoints = points_from_winner + points_from_180;

      // Player pontjainak frissítése
      const player = await Player.findOne({
        where: { username: player_username },
      });
      if (!player) {
        printLogs("warn", `Nincs ilyen játékos → ${player_username}`);
        return res.status(404).json({ error: "Nincs ilyen játékos." });
      }

      player.points += totalPoints;
      await player.save();

      // Hint létrehozása
      const hint = await Hint.create({
        match_id,
        player_username,
        winner_op,
        count_180,
        point: totalPoints,
      });

      // Console log
      printLogs("success", `Hint létrehozva → id: ${hint.id}`);
      console.log(
        `Player: ${player_username}, pontok nyertes alapján: ${points_from_winner}, pontok 180 alapján: ${points_from_180}, összesen: ${totalPoints}`
      );

      // Visszatérés a pontszámokkal
      return res.status(201).json({
        hintId: hint.id,
        player: player_username,
        points_from_winner,
        points_from_180,
        totalPoints,
      });
    } catch (err) {
      printLogs("error", `create hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba létrehozás közben." });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const hint = await Hint.findByPk(id);

      if (!hint) {
        printLogs("warn", `delete: nincs ilyen hint → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen hint." });
      }

      await hint.destroy();
      printLogs("success", `Hint törölve → id: ${id}`);
      return res.status(200).json({ message: "Törölve." });
    } catch (err) {
      printLogs("error", `delete hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba törlés közben." });
    }
  },
  async getMatchPointsBreakdown(req, res) {
    try {
      // Match-ek lekérése csökkenő match_id szerint
      const matches = await Match.findAll({
        order: [["id", "DESC"]], // csökkenő sorrend
      });

      const players = await Player.findAll({
        attributes: ["username"],
      });

      const result = [];

      for (const match of matches) {
        const [leftStr, rightStr] = match.result.split("-");
        const left = Number(leftStr);
        const right = Number(rightStr);

        const actualWinner =
          left > right ? match.op_1 : right > left ? match.op_2 : null;

        const matchResult = {
          match_id: match.id,
          match: `${match.op_1} vs ${match.op_2} (${match.result})`,
          players: {},
        };

        for (const player of players) {
          let points = 0;

          const hint = await Hint.findOne({
            where: {
              match_id: match.id,
              player_username: player.username,
            },
          });

          if (hint) {
            if (hint.winner_op === "NVR") {
              points = "NVR"; 
            } else {
              if (hint.winner_op === actualWinner) {
                points += 1;
              }
              if (hint.count_180 === match.count_180) {
                points += 1;
              }
            }
          }

          matchResult.players[player.username] = points;
        }

        result.push(matchResult); // push után már nem kell sortolni
      }

      return res.status(200).json(result);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Szerver hiba" });
    }
  },
};

module.exports = hintController;
