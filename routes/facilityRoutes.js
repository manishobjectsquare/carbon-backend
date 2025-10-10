const express = require("express");
const router = express.Router();
const facilityController = require("../controllers/facilityController");
const { facilitieUpload } = require("../middlewares/multer");
let uploadImg = facilitieUpload.fields([
  { name: "id_document", maxCount: 1 },
  { name: "tax_document", maxCount: 1 },
]);
router.post("/create", uploadImg, facilityController.createFacility);
router.get("/", facilityController.getFacilities);
router.get("/:id", facilityController.getFacilityById);
router.put("/update/:id", uploadImg, facilityController.updateFacility);
router.delete("/:id", facilityController.deleteFacility);

module.exports = router;
