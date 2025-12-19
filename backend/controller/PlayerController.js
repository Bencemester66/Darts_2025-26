const Player = require("../models/Player");
const printLogs = require("../utils/logger");

const playerController = {

  async getAll(req, res) {
    try {
      const players = await Player.findAll({
        attributes: { exclude: [] } // Minden mező lekérése
      });

      printLogs("info", `Összes játékos lekérve → darab: ${players.length}`);
      return res.status(200).json(players);

    } catch (err) {
      printLogs("error", `getAll hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },
  async getAllByPoints(req, res) {
    try {
      const players = await Player.findAll({
        attributes: { exclude: [] }, 
        order: [
          ['points', 'DESC'] 
        ]
      });

      printLogs(
        "info",
        `Összes játékos lekérve pontszám szerint rendezve → darab: ${players.length}`
      );

      return res.status(200).json(players);

    } catch (err) {
      printLogs("error", `getAll hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const player = await Player.findByPk(id);

      if (!player) {
        printLogs("warn", `getById: nincs ilyen játékos → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen játékos." });
      }

      printLogs("info", `Játékos lekérve → id: ${id}, username: ${player.username}`);
      return res.status(200).json(player);

    } catch (err) {
      printLogs("error", `getById hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },

  async create(req, res) {
    try {
      const { username, color, favorite_darts_player, points, img_url } = req.body;

      if (!username || !color || !favorite_darts_player || points === undefined || !img_url) {
        printLogs("warn", "create: hiányzó mezők");
        return res.status(400).json({ error: "Hiányzó kötelező mező." });
      }

      const existingUsername = await Player.findOne({ where: { username } });
      const existingColor = await Player.findOne({ where: { color } });
      const existingFav = await Player.findOne({ where: { favorite_darts_player } });

      if (existingUsername) {
        printLogs("warn", `create: felhasználónév foglalt → ${username}`);
        return res.status(409).json({ error: "A felhasználónév már létezik." });
      }
      if (existingColor) {
        printLogs("warn", `create: szín foglalt → ${color}`);
        return res.status(409).json({ error: "Ez a szín már foglalt." });
      }
      if (existingFav) {
        printLogs("warn", `create: kedvenc játékos foglalt → ${favorite_darts_player}`);
        return res.status(409).json({ error: "Ez a kedvenc játékos már foglalt." });
      }

      const player = await Player.create({ username, color, favorite_darts_player, points, img_url });
      printLogs("success", `Player létrehozva → id: ${player.id}, username: ${username}`);
      return res.status(201).json(player);

    } catch (err) {
      printLogs("error", `create hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba létrehozás közben." });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { username, color, favorite_darts_player, points, img_url } = req.body;

      const player = await Player.findByPk(id);
      if (!player) {
        printLogs("warn", `update: nincs ilyen játékos → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen játékos." });
      }

      if (username) player.username = username;
      if (color) player.color = color;
      if (favorite_darts_player) player.favorite_darts_player = favorite_darts_player;
      if (points !== undefined) player.points = points;
      if (img_url) player.img_url = img_url;

      await player.save();
      printLogs("success", `Player frissítve → id: ${id}, username: ${player.username}`);
      return res.status(200).json(player);

    } catch (err) {
      printLogs("error", `update hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba frissítés közben." });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const player = await Player.findByPk(id);

      if (!player) {
        printLogs("warn", `delete: nincs ilyen játékos → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen játékos." });
      }

      await player.destroy();
      printLogs("success", `Player törölve → id: ${id}, username: ${player.username}`);
      return res.status(200).json({ message: "Törölve." });

    } catch (err) {
      printLogs("error", `delete hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba törlés közben." });
    }
  }

};

module.exports = playerController;
