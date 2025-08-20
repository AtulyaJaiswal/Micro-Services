const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const { register, login, profile } = require("../controllers/userController");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", auth, profile);

module.exports = router;
