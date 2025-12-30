const express = require("express");
const router = express.Router();

// Import the controller functions
const { 
    registerUser, 
    loginUser, 
    currentUser 
} = require("../controllers/userController");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/current", currentUser);

module.exports = router;