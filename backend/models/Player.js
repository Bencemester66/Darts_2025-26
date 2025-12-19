const { DataTypes } = require("sequelize");
const connection = require("../utils/conn");

const Player = connection.define("Player", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    username: {
        allowNull: false,
        type: DataTypes.STRING(100),
        unique: true,
        allowNull:false
    },
    color: {
        allowNull: false,
        type: DataTypes.STRING(100),
        unique: true
    },
    favorite_darts_player: {
        allowNull: false,
        type: DataTypes.STRING(100),
        unique: true
    },
    points: {
        allowNull:false,
        type: DataTypes.INTEGER
    },
    img_url: {
        allowNull: false,
        type: DataTypes.STRING(100),
        defaultValue: "default.jpg"
    }
    
});

module.exports = Player;
