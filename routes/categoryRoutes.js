const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

router.post("/create", categoryController.createCategory);
router.get("/get/:id", categoryController.getCategory);
router.get("/get-all", categoryController.getAllCategories);
router.put("/update/:id", categoryController.updateCategory);
router.delete("/delete/:id", categoryController.deleteCategory);
router.patch("/change-status/:id", categoryController.changeCategoryStatus);

module.exports = router;
