const express = require("express");
const router = express.Router();
const matchController = require("../controller/MatchController");


router.get("/", matchController.getAll);

router.get("/:id", matchController.getById);

//router.put("/:id", levelController.update);

router.delete("/:id", matchController.delete);

router.post("/add", matchController.create);

router.post("/by-date", matchController.getByDate);
router.get("/:id/players", matchController.getPlayersByMatchId);
router.get("/180_count/all", matchController.getTotal180);


module.exports = router;
