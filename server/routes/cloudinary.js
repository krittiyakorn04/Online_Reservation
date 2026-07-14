const express = require("express");
const { authCheck } = require("../middlewares/auth");
const { createImages } = require("../controllers/cloudinary");
const router = express.Router();

// @ENDPOINT http://localhost:5000/api/images
router.post("/images", authCheck, createImages);

module.exports = router;
