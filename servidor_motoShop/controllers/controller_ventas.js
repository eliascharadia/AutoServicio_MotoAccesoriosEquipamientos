const VentaModel = require("../models/venta_mysql");
const ProductoVentaModel = require("../models/producto_ventas_mysql")
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");

const EXCEL_PATH = path.join(__dirname, "../archivos/tickets/ventas.xlsx");


/**
 * La función `postVentaController` se encarga de crear un nuevo registro de venta
 * y devolver una respuesta indicando si la operación fue exitosa o si ocurrió algún error.
 * @param request - El parámetro `request` contiene la información de la solicitud HTTP que llega al servidor.
 * Incluye datos enviados en el cuerpo, encabezados, parámetros y cualquier otro detalle necesario para procesar la petición.
 * @param response - El parámetro `response` se utiliza para enviar una respuesta al cliente que hizo la solicitud.
 * En este caso, la respuesta incluirá un código de estado y un objeto JSON con información sobre
 * si la venta se agregó correctamente o si hubo un fallo.
 */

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
          obj_resp.data = { id: nuevaVenta.id };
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

/**
 * La función `postVentaProductosController` se encarga de agregar un producto a una venta
 * y devolver una respuesta indicando si la operación fue exitosa o si ocurrió algún error.
 * @param request - El parámetro `request` representa la solicitud HTTP que llega al servidor.
 * Contiene información como el cuerpo de la petición, los encabezados, los parámetros
 * y cualquier otro dato que el cliente envía.
 * @param response - El parámetro `response` se utiliza para enviar la respuesta al cliente.
 * En este caso, la respuesta incluirá un código de estado y un objeto JSON
 * con un indicador de éxito y un mensaje descriptivo.
 */

const postVentaProductosController = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;
  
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



/**
 * La función `getUltimaVentaController` es una función asíncrona que obtiene todos los datos de ventas
 * y devuelve la última venta junto con un mensaje de éxito, o un mensaje de error si algo salió mal.
 * @param request - El parámetro `request` contiene la información de la solicitud HTTP enviada al servidor,
 * como encabezados, cuerpo, parámetros y otros datos relevantes necesarios para procesar la petición.
 * @param response - El parámetro `response` se utiliza para enviar la respuesta al cliente.
 * En este caso, la respuesta incluirá un código de estado y un objeto JSON con información sobre
 * si la operación fue exitosa o fallida, junto con cualquier dato adicional necesario.
 */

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

/**
 * La función `getVentaController` es una función asíncrona que renderiza una vista para la página de ventas de tickets,
 * incluyendo los scripts y estilos necesarios.
 * @param request - El parámetro `request` contiene información sobre la solicitud HTTP realizada,
 * como el método, los encabezados, los datos enviados en el cuerpo, y también los parámetros en la URL o datos de formularios.
 * En una aplicación de Express, este objeto se usa para entender y manejar la petición del cliente.
 * @param response - El parámetro `response` se utiliza para enviar la respuesta al cliente.
 * En este caso, la función renderiza la vista llamada "ventasticket" y le pasa datos como los scripts,
 * estilos y el título para su uso en la plantilla.
 */

const getVentaController = async (request, response) =>{

    
    
    const scripts = [{src:"../javascripts/varios.js"},
                     {src:"../javascripts/ticket.js"},];

    const styles = "../stylesheets/ticketEstilo.css"
    
    response.render("ventasticket", {scripts: scripts, estilos: styles, titulo:"Ticket"});
   
}





/**
 * La función `getVentaConProductosController` obtiene una venta junto con sus productos asociados según el ID proporcionado
 * y envía una respuesta con el resultado.
 * @param req - El parámetro `req` representa la solicitud HTTP realizada al servidor.
 * Contiene información como los parámetros, encabezados, el cuerpo de la petición y más.
 * En esta función, se usa `req.params` para extraer el ID necesario.
 * @param res - El parámetro `res` es el objeto de respuesta que se utiliza para enviar datos al cliente.
 * Permite establecer el código de estado HTTP y devolver información en el cuerpo de la respuesta.
 */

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

/**
 * La función `getTicketVentaController` genera un ticket en formato PDF para una venta, incluyendo
 * los datos del cliente y los productos. Luego lo guarda y actualiza un archivo de Excel con la información de la venta.
 * @param req - El parámetro `req` representa el objeto de solicitud HTTP que activó este controlador.
 * Incluye datos como encabezados, parámetros, cuerpo de la petición, consultas y más.
 * @param res - El parámetro `res` es el objeto de respuesta usado para enviar información al cliente.
 * Sirve para devolver datos, archivos o códigos de estado. En este caso, se usa para enviar el PDF generado.
 * @returns La función genera el PDF de la venta, lo guarda localmente y actualiza un archivo de Excel con los detalles.
 * Si todo sale bien, devuelve el PDF al cliente para su descarga. Si ocurre un error, lo registra
 * y devuelve un estado 500 con un mensaje de error.
 */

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