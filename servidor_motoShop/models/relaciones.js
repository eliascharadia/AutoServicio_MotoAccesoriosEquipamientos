const ProductoModel = require("./producto_orm_mysql");
const VentaModel = require("./venta_orm");
const ProductoVentaModel = require("./producto_venta_orm");
const ClienteModel = require("./cliente_orm");

// Declarar relaciones
VentaModel.belongsToMany(ProductoModel, {
  through: ProductoVentaModel,
  foreignKey: "ventaId",
  otherKey: "productoId",
  as: "Productos"
});

ProductoModel.belongsToMany(VentaModel, {
  through: ProductoVentaModel,
  foreignKey: "productoId",
  otherKey: "ventaId",
  as: "ventasProducto"
});

// relacion: cliente tiene muchas ventas(compras)
ClienteModel.hasMany(VentaModel, {
  foreignKey: "clienteId",
  as: "ventasCliente"
});

// relación: Una venta pertenece a un cliente
VentaModel.belongsTo(ClienteModel, {
  foreignKey: "clienteId",
  as: "cliente"
});


module.exports = { VentaModel, ProductoModel, ClienteModel, ProductoVentaModel };
