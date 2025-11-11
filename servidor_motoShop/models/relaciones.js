const ProductoModel = require("./producto_orm_mysql");
const VentaModel = require("./venta_orm");
const ProductoVentaModel = require("./producto_venta_orm");

// Declarar relaciones
VentaModel.belongsToMany(ProductoModel, {
  through: ProductoVentaModel,
  foreignKey: "ventaId"
});

ProductoModel.belongsToMany(VentaModel, {
  through: ProductoVentaModel,
  foreignKey: "productoId"
});


module.exports = { VentaModel, ProductoModel };
