// este archivo define el modelo User con Sequelize
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", { // definimos el modelo User
    name: {
        type: DataTypes.STRING,
        allowNull: false, 
    },
    email: {
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true, 
    },
});

module.exports = User;