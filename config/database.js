// este archivo configura la conexión a la base de datos PostgreSQL usando Sequelize
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("apidb", "admin", "admin123", { // creamos una instancia de Sequelize (modelos que representan tablas en bd)
    host: "postgres", 
    port: 5432,
    dialect: "postgres",
});

module.exports = sequelize;