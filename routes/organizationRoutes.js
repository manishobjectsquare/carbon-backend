const express = require("express");
const router = express.Router();
const orgController = require("../controllers/organizationController");

router.post("/create", orgController.createOrganization);
router.get("/:id", orgController.getOrganizationById);
router.put("/:id", orgController.updateOrganization);
router.get("/", orgController.getAllOrganizationsPaginated);
router.delete("/:id", orgController.deleteOrganization);

module.exports = router;
