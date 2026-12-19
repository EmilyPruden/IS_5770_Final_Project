const {EntitySchema} = require("typeorm");

const Dyes = new EntitySchema({
    name: "Dyes",
    columns: {
        id: {
            type: "bigint",
            primary: true,
            generated: "increment"
        },
        name: {
            type: "varchar",
            length: 100
        },
        scientificName: {
            type: "varchar",
            length: 100
        },
        color: {
            type: "varchar",
            length: 100
        },
        nativeTo: {
            type: "text"
        },
        usedIn: {
            type: "text"
        }
    }
});

module.exports = Dyes