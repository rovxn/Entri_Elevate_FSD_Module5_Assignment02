const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/taskController");

router.get("/", auth, controller.getTasks);
router.post("/", auth, controller.addTask);
router.put("/:id", auth, controller.updateTask);
router.delete("/:id", auth, controller.deleteTask);

module.exports = router;
