const VentaModel = require("../models/venta_mysql");
const ProductoVentaModel = require("../models/producto_ventas_mysql")
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");

const EXCEL_PATH = path.join(__dirname, "../archivos/tickets/ventas.xlsx");


const postVentaController = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;

        const nuevaVenta = await VentaModel.agregar(obj);
      

        if (nuevaVenta) {
          estado = 201;
          obj_resp.exito = true;
          obj_resp.mensaje = "Se ha registrado la venta exitosamente.";
          obj_resp.data = { id: nuevaVenta.id }; // ✅ devolvemos el id
        } else {
          obj_resp.mensaje = "No se pudo crear la venta.";
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}

const postVentaProductosController = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;
        console.log("estoy afuera")
        if(await ProductoVentaModel.agregar(obj)) {
            console.log("estoy adentro")
            estado = 201;
            obj_resp.exito = true;
            obj_resp.mensaje = "Se ha registrado la venta exitosamente."
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
        console.log(err.message);
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}



const getUltimaVentaController = async (request, response) =>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo obtener."};
    try {
        const ventas = await VentaModel.obtenerTodos();
        if (ventas){
            obj_resp.exito = true;
            obj_resp.mensaje = "Se obtuvo perfectamente"
            obj_resp.data = ventas.at(-1);
        }
    } catch (error) {
        estado = 500;
        obj_resp.mensaje += error.message;
    }finally{
        response.status(estado).json(obj_resp);
    }
}

const getVentaController = async (request, response) =>{

    
    
    const scripts = [{src:"../javascripts/varios.js"},
                     {src:"../javascripts/ticket.js"},];

    const styles = "../stylesheets/carritoEstilo.css"
    
    response.render("ventasticket", {scripts: scripts, estilos: styles, titulo:"Ticket"});
   
}





const getVentaConProductosController = async (req, res) => {
  let estado = 200;
  const obj_resp = { exito: false, mensaje: "No se pudo obtener la venta." };

  try {
    const { id } = req.params; 

    const venta = await VentaModel.obtenerVentasConProductos(id);

    if (venta) {
      obj_resp.exito = true;
      obj_resp.mensaje = "Venta obtenida correctamente.";
      obj_resp.data = venta;
    } else {
      obj_resp.mensaje = "No existe la venta con ese ID.";
    }

  } catch (err) {
    console.error("Error al obtener venta con productos:", err);
    estado = 500;
    obj_resp.mensaje += " " + err.message;
  } finally {
    res.status(estado).json(obj_resp);
  }

};

const getTicketVentaController = async (req, res) => {
  try {
    const { id } = req.params;

    // 1 Buscar la venta con cliente y productos
    const venta = await VentaModel.obtenerVentasConProductosClientes(id)
    const ventaData = venta.toJSON();

    if (!venta) {
      return res.status(404).send("Venta no encontrada");
    }

    // 2 Generar PDF
    const pdfPath = path.join(__dirname, `../archivos/tickets/ticket_${venta.id}.pdf`);
    const stream = fs.createWriteStream(pdfPath);
    const doc = new PDFDocument();
    doc.pipe(stream);

    doc.fontSize(18).text("🏍️ Ticket de Compra - MotoShop", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Cliente: ${venta.cliente.nombreUsuario}`);
    doc.text(`Fecha: ${new Date(venta.fecha).toLocaleString()}`);
    doc.text(`N° de orden: 000${venta.id}`);
    doc.moveDown();
    doc.text("Productos:", { underline: true });

    let total = 0;
    ventaData.Productos.forEach(p => {
      const subtotal = p.precio * p.ProductoVenta.cantidad;
      total += subtotal;
      doc.text(`${p.nombre} x${p.ProductoVenta.cantidad} - $${subtotal.toFixed(2)}`);
    });

    doc.moveDown();
    doc.text(`Total: $${total.toFixed(2)}`, { align: "right" });
    doc.end();


    stream.on("finish", () => {
      console.log("✅ PDF generado correctamente en:", pdfPath);
      res.download(pdfPath, (err) => {
        if (err) {
          console.error("❌ Error al enviar el PDF:", err.message);
          if (!res.headersSent) {
            res.status(500).send("Error al enviar el PDF");
          }
        } else {
          console.log("📤 PDF enviado al cliente correctamente");
        }
      });
    });

    
    stream.on("error", (err) => {
      console.error("❌ Error al escribir el PDF:", err.message);
      if (!res.headersSent) {
        res.status(500).send("Error al generar el PDF");
      }
    });


    // 3 Guardar/actualizar Excel
    let workbook;
    let worksheet;
    if (fs.existsSync(EXCEL_PATH)) {
      workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(EXCEL_PATH);
      worksheet = workbook.getWorksheet("Ventas");
    } else {
      workbook = new ExcelJS.Workbook();
      worksheet = workbook.addWorksheet("Ventas");
      worksheet.columns = [
        { header: "ID Venta", key: "id", width: 10 },
        { header: "Cliente", key: "cliente", width: 20 },
        { header: "Fecha", key: "fecha", width: 25 },
        { header: "Producto", key: "producto", width: 30 },
        { header: "Cantidad", key: "cantidad", width: 10 },
        { header: "Subtotal", key: "subtotal", width: 15 }
      ];
    }

    ventaData.Productos.forEach(p => {
      worksheet.addRow({
        id: ventaData.id,
        cliente: ventaData.cliente.nombreUsuario,
        fecha: new Date(ventaData.fecha).toLocaleString(),
        producto: p.nombre,
        cantidad: p.ProductoVenta.cantidad,
        subtotal: (p.precio * p.ProductoVenta.cantidad).toFixed(2)
      });
    });

    await workbook.xlsx.writeFile(EXCEL_PATH);

    

  } catch (error) {
    console.error("Error al generar ticket:", error.message);
    res.status(500).send("Error al generar el ticket");
  }
};

module.exports = {postVentaController, getVentaController, getVentaConProductosController, getUltimaVentaController, postVentaProductosController, getTicketVentaController};