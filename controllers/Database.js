const postgres = require("../app-data-source");
const DyeTable = require("../entities/Dyes.entities");

const dyeRepo = postgres.manager.getRepository(DyeTable);

const index = async (req, res) => {
    const dyeList = await dyeRepo.find({
        order: { name: "ASC" }
    });

    res.render("Database/index", { title: "Natural Dye Database", dyeList });
};

const show = async (req, res) => {
    const dye = await dyeRepo.findOneBy({ id: req.params.id });
    res.render(`Database/${dye.url}`, { title: dye.name })
};

module.exports = { index, show };