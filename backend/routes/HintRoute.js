const express = require("express");
const router = express.Router();
const hintController = require("../controller/HintController");

router.get("/", hintController.getAll);
router.get("/:id", hintController.getById);
router.post("/", hintController.create);
router.get("/all/statistics", hintController.getMatchPointsBreakdown);
router.delete("/:id", hintController.delete);

module.exports = router;
