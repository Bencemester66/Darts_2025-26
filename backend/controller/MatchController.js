const { fn, col } = require("sequelize");
const Match = require("../models/Match");
const printLogs = require("../utils/logger");

const matchController = {
  async getAll(req, res) {
    try {
      const matches = await Match.findAll();

      printLogs("success", `Összes meccs lekérve → darab: ${matches.length}`);

      return res.status(200).json(matches);
    } catch (err) {
      printLogs("error", `getAll hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;

      const match = await Match.findByPk(id);

      if (!match) {
        printLogs("warn", `getById: nincs ilyen meccs → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen meccs." });
      }

      printLogs("success", `Meccs lekérve → id: ${id}`);

      return res.status(200).json(match);
    } catch (err) {
      printLogs("error", `getById hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;

      const match = await Match.findByPk(id);

      if (!match) {
        printLogs("warn", `delete: nincs ilyen szint → id: ${id}`);
        return res.status(404).json({ error: "Nincs ilyen szint." });
      }

      await match.destroy();

      printLogs("success", `Mecccs törölve → id: ${id}`);

      return res.status(200).json({ message: "Törölve." });
    } catch (err) {
      printLogs("error", `delete hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba törlés közben." });
    }
  },

  async create(req, res) {
    try {
      const { date, op_1, op_2, result, count_180 } = req.body;

      if (!date || !op_1 || !op_2 || !result || count_180 === undefined) {
        printLogs("warn", "create: hiányzó mezők");
        return res.status(400).json({ error: "Hiányzó kötelező mező." });
      }

      const match = await Match.create({
        date,
        op_1,
        op_2,
        result,
        count_180,
      });

      printLogs("success", `Meccs hozzáadva → id: ${match.id}`);

      return res.status(201).json({
        message: "Sikeresen létrehozva.",
        data: match,
      });
    } catch (err) {
      printLogs("error", `create hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba létrehozás közben." });
    }
  },
  async getByDate(req, res) {
    try {
      const { date } = req.body;

      if (!date) {
        printLogs("warn", "getByDate: hiányzó dátum");
        return res.status(400).json({ error: "Hiányzó dátum." });
      }

      const matches = await Match.findAll({
        where: { date },
      });

      printLogs(
        "success",
        `Meccsek lekérve dátum alapján → ${date}, darab: ${matches.length}`
      );

      return res.status(200).json(matches);
    } catch (err) {
      printLogs("error", `getByDate hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },
  async getTotal180(req, res) {
  try {
    const result = await Match.findOne({
      attributes: [[fn("SUM", col("count_180")), "total_180"]],
      raw: true
    });

    const total180 = Number(result?.total_180 ?? 0);

    printLogs("success", `Összes 180 (meccsekből) → ${total180}`);

    return res.status(200).json({
      total_180: total180
    });

  } catch (err) {
    printLogs("error", `getTotal180 hiba: ${err.message}`);
    return res.status(500).json({ error: "Szerver hiba." });
  }
},

  async getPlayersByMatchId(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        printLogs("warn", "getPlayersByMatchId: hiányzó match id");
        return res.status(400).json({ error: "Hiányzó meccs azonosító." });
      }

      const match = await Match.findByPk(id, {
        attributes: ["op_1", "op_2"],
      });

      if (!match) {
        printLogs("warn", `getPlayersByMatchId: nincs ilyen meccs → id: ${id}`);
        return res.status(404).json({ error: "Meccs nem található." });
      }

      printLogs(
        "success",
        `Meccs játékosai lekérve → id: ${id}, ${match.op_1} vs ${match.op_2}`
      );

      return res.status(200).json({
        op_1: match.op_1,
        op_2: match.op_2,
      });
    } catch (err) {
      printLogs("error", `getPlayersByMatchId hiba: ${err.message}`);
      return res.status(500).json({ error: "Szerver hiba." });
    }
  },
};

module.exports = matchController;
