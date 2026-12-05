const express = require("express");
const projectController = require("../controllers/projectController");
const requireSignin = require("../middleware/requireSignin");
const router = express.Router();

router.post("/", requireSignin, projectController.add);
router.get("/", projectController.getAll);
router.get("/:id", projectController.getByID);
router.put("/:id", requireSignin, projectController.update);
router.delete("/:id", requireSignin, projectController.remove);

module.exports = router;