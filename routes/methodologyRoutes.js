const express = require("express");
const router = express.Router();
const methodologyController = require("../controllers/methodologyController");

router.post("/create", methodologyController.createMethodology);

router.get("/", methodologyController.getAllMethodologies);

router.get("/:id", methodologyController.getMethodologyById);

router.put("/update/:id", methodologyController.updateMethodology);

router.delete("/delete/:id", methodologyController.deleteMethodology);

module.exports = router;
