const express = require("express");
const userController = require("../controllers/userController");
const requireSignin = require("../middleware/requireSignin");
const router = express.Router();

router.post("/", userController.add);
router.get("/", userController.getAll);
router.get("/:id", userController.getByID);
router.put("/:id", requireSignin, userController.update);
router.delete("/:id", requireSignin, userController.remove);

module.exports = router;