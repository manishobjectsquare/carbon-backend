const express = require("express");
const router = express.Router();
const emissionController = require("../controllers/emissionController");

router.post("/create", emissionController.addEmissionEntry);
router.get("/list", emissionController.getAllEmissionEntries);
router.get("/:id", emissionController.getEmissionEntryById);
router.put("/update/:id", emissionController.updateEmissionEntry);
router.delete("/delete/:id", emissionController.deleteEmissionEntry);

module.exports = router;
