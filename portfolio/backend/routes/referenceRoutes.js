const express = require("express");
const referenceController = require("../controllers/referenceController");
const requireSignin = require("../middleware/requireSignin");
const router = express.Router();

router.post("/", requireSignin, referenceController.add);
router.get("/", referenceController.getAll);
router.get("/:id", referenceController.getByID);
router.put("/:id", requireSignin, referenceController.update);
router.delete("/:id", requireSignin, referenceController.remove);

module.exports = router;