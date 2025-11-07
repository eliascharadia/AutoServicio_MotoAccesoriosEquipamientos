const { DataTypes } = require('sequelize');
const sequelize = require("../libs/db");

const ProductoVentaModel = sequelize.define("ProductoVenta", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ventaId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    productoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    }
}, {
    tableName: "productos_ventas",
    timestamps: false
});

module.exports = ProductoVentaModel;
