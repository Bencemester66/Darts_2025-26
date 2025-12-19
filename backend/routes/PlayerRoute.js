const express = require("express");
const router = express.Router();
const playerController = require("../controller/PlayerController");


router.get("/", playerController.getAll);
//router.get("/:id", playerController.getById);
router.get("/by-points", playerController.getAllByPoints)
router.post("/", playerController.create);
router.put("/:id", playerController.update);
router.delete("/:id", playerController.delete);

module.exports = router;
