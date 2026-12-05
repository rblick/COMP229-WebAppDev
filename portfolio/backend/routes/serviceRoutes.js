const express = require("express");
const serviceController = require("../controllers/serviceController");
const requireSignin = require("../middleware/requireSignin");
const router = express.Router();

router.post("/", requireSignin, serviceController.add);
router.get("/", serviceController.getAll);
router.get("/:id", serviceController.getByID);
router.put("/:id", requireSignin, serviceController.update);
router.delete("/:id", requireSignin, serviceController.remove);

module.exports = router;