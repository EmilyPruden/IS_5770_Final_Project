const {EntitySchema} = require("typeorm");

const Products = new EntitySchema({
    name: "Products",
    columns: {
        id: {
            type: "bigint",
            primary: true,
            generated: "increment"
        },
        sku: {
            type: "varchar",
            length: 20,
            unique: true,
        },
        name: {
            type: "varchar",
            length: 100,
        },
        description: {
            type: "text",
        },
        price: {
            type: "decimal",
            precision: 10,
            scale: 2,
        },
        imageUrl: {
            type: "varchar",
            nullable: true,
            name: "image_url",
        }
    }
});

module.exports = Products