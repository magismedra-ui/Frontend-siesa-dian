import { FormGestionGastosViajeData, FormGestionGastosViajeValidation, FormGestionGastosViajeValues } from "./constants";
import jsPDF from 'jspdf';

const generatePDF = async (formValues: any) => {

  const doc = new jsPDF('p', 'mm', 'a4');
  let nextY = 20;

  // Logo
  const logo = new Image();
  logo.src = 'https://megatiendas.vtexassets.com/assets/vtex.file-manager-graphql/images/5f3d8d0b-f1b6-49b6-a709-d0cc70563a00___0ed0cd10e798b7dc852f11fe8526f97a.jpeg';
  await new Promise((resolve) => {
    logo.onload = () => {
      doc.addImage(logo, 'JPEG', 15, 10, 30, 20);
      resolve(null);
    };
  });

  const origenIcon = "data:image/png;base64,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";
  const destinoIcon = "data:image/png;base64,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";
  const busIcon = "data:image/png;base64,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";
  const carIcon = "data:image/png;base64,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";

  // Encabezado
  doc.setFontSize(10);
  doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 160, 20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('GESTIÓN DE GASTOS DE VIAJE', 55, 20);
  doc.line(0, 35, 210, 35);

  // Fondo gris para campos generales
  doc.setFillColor(230, 230, 230);
  doc.rect(0, 36, 210, 63, 'F');

  // Campos Generales
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Solicitante:', 20, 45);
  doc.setFont('helvetica', 'normal');
  doc.text(`${formValues.solicitante || 'No especificado'}`, 20, 50);

  doc.setFont('helvetica', 'bold');
  doc.text('Cédula:', 65, 45);
  doc.setFont('helvetica', 'normal');
  doc.text(`${formValues.cedula || 'No especificado'}`, 65, 50);

  doc.setFont('helvetica', 'bold');
  doc.text('Tipo de Solicitud:', 110, 45);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${formValues.tipoSolicitud || 'No especificado'}`, 110, 50);

  doc.setFont('helvetica', 'bold');
  doc.text('Celular:', 155, 45);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`${formValues.celular || 'No especificado'}`, 155, 50);

  // Segunda línea
  doc.setFont('helvetica', 'bold');
  doc.text('Ciudad Origen:', 20, 60);
  doc.setFont('helvetica', 'normal');
  doc.text(`${formValues.ciudadOrigen || 'No especificado'}`, 20, 65);

  doc.setFont('helvetica', 'bold');
  doc.text('Ciudad Destino:', 65, 60);
  doc.setFont('helvetica', 'normal');
  doc.text(`${formValues.ciudadDestino || 'No especificado'}`, 65, 65);

  doc.setFont('helvetica', 'bold');
  doc.text('Inicio del Viaje:', 110, 60);
  doc.setFont('helvetica', 'normal');
  doc.text(`${formValues.fechaSalida || 'No especificado'}`, 110, 65);

  doc.setFont('helvetica', 'bold');
  doc.text('Fin del Viaje:', 155, 60);
  doc.setFont('helvetica', 'normal');
  doc.text(`${formValues.fechaRegreso || 'No especificado'}`, 155, 65);

  // Tercera línea (Hospedaje)
  const estaMarcado = formValues.requiereHospedaje; // Booleano
  if (estaMarcado) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Requiere Hospedaje:', 20, 75);
    doc.setFont('helvetica', 'normal');
    doc.text(`${estaMarcado ? 'Si' : 'No'}`, 20, 80);
    doc.setFont('helvetica', 'bold');
    doc.text('CheckIn:', 65, 75);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.checkIn || 'No especificado'}`, 65, 80);
    doc.setFont('helvetica', 'bold');
    doc.text('CheckOut:', 110, 75);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.checkOut || 'No especificado'}`, 110, 80);
    doc.setFont('helvetica', 'bold');
    doc.text('Noches de Hospedaje:', 155, 75);
    doc.setFont('helvetica', 'normal');

    const checkInDate = new Date(formValues.checkIn);
    const checkOutDate = new Date(formValues.checkOut);
    const differenceInMillis = checkOutDate.getTime() - checkInDate.getTime();
    const differenceInDays = differenceInMillis / (1000 * 3600 * 24);

    doc.text(`${differenceInDays || 'No especificado'}`, 155, 80);
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Requiere Hospedaje:', 20, 75);
    doc.setFont('helvetica', 'normal');
    doc.text(`${estaMarcado ? 'Si' : 'No'}`, 20, 80);
  }
  nextY = 90;

  // Sección específica según tipoSolicitud (usamos "opciones")
  if (formValues.tipoSolicitud === 'TIQUETES AÉREOS') {
    const tituloAereo = '-------- VIAJE AÉREO ---------';
    const pageWidth = doc.internal.pageSize.width;
    const textWidth = doc.getTextWidth(tituloAereo);
    const x = (pageWidth - textWidth) / 2;
    const y = nextY + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(tituloAereo, x - 10, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Fecha de nacimiento:', 20, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.fechaNacimiento || 'No especificado'}`, 20, nextY + 25);

    let luggageText = [];
    if (formValues.equiMano) luggageText.push('Mano');
    if (formValues.equiCabina) luggageText.push('Cabina');
    if (formValues.equiBodega) luggageText.push('Bodega');
    if (luggageText.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.text('Equipaje:', 90, nextY + 20);
      doc.setFont('helvetica', 'normal');
      doc.text(luggageText.join(', '), 90, nextY + 25);
    }

    let rutaSeleccionada = '';
    if (formValues.ruta == 'soloida') rutaSeleccionada = 'Ruta: Solo Ida';
    if (formValues.ruta == 'idayvuelta') rutaSeleccionada = 'Ida y Vuelta';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Ruta:', 155, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${rutaSeleccionada || 'No especificado'}`, 155, nextY + 25);


    doc.addImage(origenIcon, 'PNG', 45, nextY + 28, 12, 12);
    doc.addImage(destinoIcon, 'PNG', 120, nextY + 28, 12, 12);

    doc.setFont('helvetica', 'bold');
    doc.text('Ciudad Origen:', 60, nextY + 35);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13);
    doc.text(`${formValues.rutaOrigen || 'No especificado'}`, 60, nextY + 40);

    doc.setFont('helvetica', 'bold');
    doc.text('Ciudad Destino:', 135, nextY + 35);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13);
    doc.text(`${formValues.rutaDestino || 'No especificado'}`, 135, nextY + 40);

    doc.line(20, nextY + 50, 190, nextY + 50);
    nextY += 50;
  }

  if (formValues.tipoSolicitud === 'VIAJES INTERMUNICIPAL') {
    const tituloTerrestre = '-------- VIAJE TERRESTRE ---------';
    const pageWidth = doc.internal.pageSize.width;
    const textWidth = doc.getTextWidth(tituloTerrestre);
    const x = (pageWidth - textWidth) / 2;
    const y = nextY + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(tituloTerrestre, x - 10, y);

    doc.setFontSize(11);
    if (formValues.transPropio) {
      doc.addImage(carIcon, 'PNG', 80, nextY + 20, 12, 12);
      doc.setFont('helvetica', 'bold');
      doc.text('Transporte Propio:', 95, nextY + 27);
      doc.setFont('helvetica', 'normal');
      doc.text(`${formValues.transPropio == true ? 'Si' : 'No'}`, 95, nextY + 32);
    } else {
      doc.addImage(busIcon, 'PNG', 80, nextY + 20, 12, 12);
      doc.setFont('helvetica', 'bold');
      doc.text('Transporte Propio:', 95, nextY + 27);
      doc.setFont('helvetica', 'normal');
      doc.text(`${formValues.transPropio == true ? 'Si' : 'No'}`, 95, nextY + 32);
    }
    doc.line(20, nextY + 40, 190, nextY + 40);
    nextY += 50;
  }

  if (formValues.tipoSolicitud === 'LEGALIZACIÓN DE GASTOS') {
    const tituloLegalizacion = '-------- LEGALIZACIÓN DE GASTOS ---------';
    const pageWidth = doc.internal.pageSize.width;
    const textWidth = doc.getTextWidth(tituloLegalizacion);
    const x = (pageWidth - textWidth) / 2;
    const y = nextY + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(tituloLegalizacion, x - 15, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Código OTP:', 20, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.otp || 'No especificado'}`, 20, nextY + 25);

    doc.setFont('helvetica', 'bold');
    doc.text('Valor Anticipo:', 65, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.valorAnticipo || 'No especificado'}`, 65, nextY + 25);

    doc.setFont('helvetica', 'bold');
    doc.text('Valor Gastado:', 110, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.totalGastos || 'No especificado'}`, 110, nextY + 25);

    doc.setFont('helvetica', 'bold');
    doc.text('Valor Total:', 155, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.valorTotal || 'No especificado'}`, 155, nextY + 25);
    nextY += 35;
  }

  if (formValues.tipoSolicitud === 'REINTEGRO DE GASTOS') {
    const tituloReintegro = '-------- REINTEGRO DE GASTOS ---------';
    const pageWidth = doc.internal.pageSize.width;
    const textWidth = doc.getTextWidth(tituloReintegro);
    const x = (pageWidth - textWidth) / 2;
    const y = nextY + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(tituloReintegro, x - 15, y);

    doc.setFontSize(12);
    doc.text('Valor Gastado:', 90, nextY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`${formValues.totalGastos || 'No especificado'}`, 90, nextY + 25);
    nextY += 35;
  }

  // Tabla de Gastos
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  const tableWidth = pageWidth - margin * 2;
  const cellHeight = 10;

  const tituloTablaGastos = '-------- TABLA DE GASTOS ---------';
  const textWidth = doc.getTextWidth(tituloTablaGastos);
  const x = (pageWidth - textWidth) / 2;
  const y = nextY + 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(tituloTablaGastos, x - 15, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  const headers = ['Concepto', 'Valor'];
  const columnWidth = tableWidth / headers.length;
  let startY = nextY + 15;

  // Encabezados de la tabla
  doc.setFillColor(230, 230, 230);
  doc.rect(margin, startY, tableWidth, cellHeight, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text(headers[0], margin + 5, startY + 7);
  doc.text(headers[1], margin + columnWidth + 50, startY + 7);
  startY += cellHeight;

  // Datos de la tabla
  const gastos = [
    { nombre: 'Pasajes Terrestres', valor: formValues.gTerrestresValor || '0' },
    { nombre: 'Combustible', valor: formValues.gCombustibleValor || '0' },
    { nombre: 'Taxi', valor: formValues.gTaxiValor || '0' },
    { nombre: 'Alimentación', valor: formValues.gAlimentacionValor || '0' },
    { nombre: 'Otros', valor: formValues.gOtrosValor || '0' },
    { nombre: 'Subtotal', valor: formValues.totalGastos || '0' },
  ];

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  gastos.forEach((gasto, rowIndex) => {
    const xNombre = margin;
    const xValor = margin + columnWidth;

    if (rowIndex % 2 === 0) {
      doc.setFillColor(240, 240, 240);
    } else {
      doc.setFillColor(255, 255, 255);
    }

    doc.rect(xNombre, startY, columnWidth, cellHeight, 'F');
    doc.rect(xValor, startY, columnWidth, cellHeight, 'F');

    doc.setTextColor(0, 0, 0);
    doc.text(gasto.nombre, xNombre + 5, startY + 7);
    doc.text(gasto.valor.toString(), xValor + 50, startY + 7, { align: 'left' });

    startY += cellHeight;
  });
  nextY = startY + 10;


  if (formValues.tipoSolicitud === 'TIQUETES AÉREOS' || formValues.tipoSolicitud === 'VIAJES INTERMUNICIPAL') {
    //doc.addPage();
    const tituloAutorizacion = '-------- Autorización ---------';
    const pageWidthAutorizacion = doc.internal.pageSize.width;
    const textWidthAutorizacion = doc.getTextWidth(tituloAutorizacion);
    const xAutorizacion = (pageWidthAutorizacion - textWidthAutorizacion) / 2 - 10;
    const yAutorizacion = nextY;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(tituloAutorizacion, xAutorizacion, yAutorizacion);

    doc.setFontSize(11);
    const estadoDescuento = formValues.autorizarDescuento == true ? 'Sí' : 'No';
    doc.text('¿Autorización de Descuento? ' + estadoDescuento, 120, nextY + 35);
    const fechaActual = new Date().toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

    const maxWidth = 250;
    const autorizacionDescuento = `Yo, ${formValues.solicitante}, identificado con Cédula de Ciudadanía N° ${formValues.cedula}, por medio de la presente autorizo que, en caso de no realizar la legalización del anticipo recibido por valor de $${formValues.totalGastos}, dentro de 48 horas posteriores a la fecha de regreso del viaje, se proceda con el descuento del mismo a través de nómina, en un plazo de una a seis cuotas, dependiendo del valor del anticipo. Se firma en ${formValues.ciudadOrigen} a los ${fechaActual}.`;
    const autorizacionFormateado = doc.splitTextToSize(autorizacionDescuento, maxWidth);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(autorizacionFormateado, 20, nextY + 5);

    if (formValues.firma) {
      const firmaImg = new Image();
      firmaImg.src = formValues.firma;
      await new Promise((resolve) => {
        firmaImg.onload = () => {
          doc.text('Firma:', 20, nextY + 20);
          doc.addImage(firmaImg, 'JPEG', 20, nextY + 25, 80, 20);
          doc.setFont('helvetica', 'normal');
          doc.text(`${formValues.solicitante || 'No especificado'}`, 20, nextY + 50);
          doc.text(`Nit / CC: ${formValues.cedula || 'No especificado'}`, 20, nextY + 55);
          resolve(null);
        };
      });
    } else {
      doc.text('Firma: No registrada', 20, nextY + 35);
    }
  }

  const pdfBlob = doc.output("blob");
  return pdfBlob;
};

export default generatePDF;