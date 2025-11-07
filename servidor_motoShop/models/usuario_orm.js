const {DataTypes} = require('sequelize');

const sequelize = require("../libs/db");


const UsuarioModel = sequelize.define("Usuario", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
    {
        tableName: "usuarios",
        timestamps: false
    }
);


module.exports = UsuarioModel;