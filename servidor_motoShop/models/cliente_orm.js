const { DataTypes } = require('sequelize');
const sequelize = require('../libs/db');
const VentaORM = require('./venta_orm');

const ClienteORM = sequelize.define('Cliente', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombreUsuario: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'clientes',
  timestamps: false
});

ClienteORM.hasMany(VentaORM, {
  foreignKey: 'clienteId',
  as: 'ventas'
});

module.exports = ClienteORM;
