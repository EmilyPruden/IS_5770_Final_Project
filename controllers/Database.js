const postgres = require("../app-data-source");
const DyeTable = require("../entities/Dyes.entities");

const dyeRepo = postgres.manager.getRepository(DyeTable);

const index = async (req, res) => {
    const selectedCategory = req.query.category;

    // the filtered, name-sorted list for the table
    const dyeList = await dyeRepo.find({
        order: { name: "ASC" }
    });

    res.render("Database/index", { title: "Natural Dye Database", dyeList });
};

const show = async (req, res) => {
    const id = req.params.id;
};

module.exports = { index, show };