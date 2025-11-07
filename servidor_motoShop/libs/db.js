require("dotenv").config();

const {Sequelize} = require('sequelize');


const sequelize = new Sequelize(process.env.DB_DATA_BASE || "test", process.env.DB_USER || "root", process.env.DB_PWD || "",
    {
        host: process.env.DB_HOST ||"localhost",
        dialect: "mysql"
    });


module.exports = sequelize;