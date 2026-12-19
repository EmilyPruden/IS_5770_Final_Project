const express = require("express");
const Product = require("../controllers/Store");

const router = express.Router();

router.get("/", Product.index);
router.get("/:id", Product.show);

module.exports = router;
