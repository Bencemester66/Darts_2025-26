const { DataTypes } = require("sequelize");
const connection = require("../utils/conn");

const Hint = connection.define("Hint", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },

    match_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "Matches",
            key: "id"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
    },

    player_username: {
        type: DataTypes.STRING(100),
        allowNull: false,
        references: {
            model: "Players",
            key: "username"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
    },

    winner_op: {
        type: DataTypes.STRING(30),
        allowNull: false
    },
    count_180: {
        allowNull:false,
        type:DataTypes.INTEGER
    }
}, {
    tableName: "Hints",
    timestamps: false
});

module.exports = Hint;
