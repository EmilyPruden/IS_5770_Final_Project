const express = require("express");
const Database = require("../controllers/Database");

const router = express.Router();

router.get("/", Database.index);
router.get("/:id", Database.show)

module.exports = router;
