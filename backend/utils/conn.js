const { Sequelize } = require("sequelize");

const connection = new Sequelize("darts_25_26", "root", "", {
    dialect: "mysql",
    host: "localhost"
});

module.exports = connection;
