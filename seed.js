require("dotenv").config();
require("reflect-metadata");
const postgres = require("./app-data-source");
const DyeTable = require("./entities/Dyes.entities");
const ProductTable = require("./entities/Products.entities");

const dyes = [
    {name: "Dyer's Woad", scientificName: "Isatis tinctoria", color: "Blue", nativeTo: "Southeastern Russia", usedIn: "Europe, North Africa, Central Asia", url:"dyers-woad"},
    {name: "Weld", scientificName:"Reseda luteola", color:"Yellow", nativeTo:"Europe, Western Asia", usedIn:"Europe, Western Asia, Mediterranean", url:"weld"},
    {name:"Madder", scientificName:"Rubia tinctorum", color:"Red", nativeTo:"Mediterranean, Central Asia", usedIn:"Mediterranean, Central Asia, Europe", url:"madder"},
    {name:"Eastern Black Walnut", scientificName:"Juglans nigra", color:"Brown", nativeTo:"North America", usedIn:"North America, Europe", url:"eastern-black-walnut"}
];

const products = [
    {sku: "B-001", name:"Green Stag Natural Dye Encyclopedia", description:"All the information from our online database, organized in a hardcover encyclopedia. Enjoy descriptive entries and full-color images even without an internet connection.", price:25.00},
    {sku:"B-002", name:"North American Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to North America. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
    {sku:"B-003", name:"Central American Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to Central America. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
    {sku:"B-004", name:"South American Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to South America. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
    {sku:"B-005", name:"Western European Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to Western Europe. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
    {sku:"B-006", name:"Eastern European Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to Eastern Europe. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
    {sku:"B-007", name:"North African Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to North Africa. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
    {sku:"B-008", name:"Central Asian Dye Foraging Guide", description:"A waterproof, soft-cover guide to all natural dyes common to Central Asia. Includes pictures for easy identification, as well as tips on when and where to forage.", price:13.99},
];

const seed = async () => {
    await postgres.initialize();
    const dyeRepo = postgres.manager.getRepository(DyeTable);
    const productRepo = postgres.manager.getRepository(ProductTable);

    // Seeding dye database
    if ((await dyeRepo.count()) === 0) {
        for (const dye of dyes) {
            await dyeRepo.save(dyeRepo.create(dye));
        }

        console.log("Seeded", await dyeRepo.count(), "dyes.");
    }else{
        console.log("Dyes already exist. Skipping.");
    }  

    // Seeding product database
    if ((await productRepo.count()) === 0) {
        for (const product of products) {
            const imageUrl = `/images/products/${product.sku}.svg`;
            await productRepo.save(productRepo.create({ ...product, imageUrl}));
        }
        console.log("Seeded", await productRepo.count(), "products.");
    }else{
        console.log("Products already exist. Skipping.");
    }
    
    await postgres.destroy();
};

seed().catch(e => console.log(e));