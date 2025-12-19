const { DataTypes } = require("sequelize");
const connection = require("../utils/conn");

const Match = connection.define("Match", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull:false
    },
    date: {
        allowNull: false,
        type: DataTypes.STRING(100),
        allowNull:false
    },
    op_1: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    op_2: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    result: {
        allowNull: false,
        type: DataTypes.STRING(250),
    },
    count_180: {
        allowNull:false,
        type: DataTypes.INTEGER
    }
})

module.exports = Match;
