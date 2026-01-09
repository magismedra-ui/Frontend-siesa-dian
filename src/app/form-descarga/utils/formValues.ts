export interface FormValues {
    cedula: string;
    solicitante: string;
    tipoSolicitud: 'Viaje Aéreo' | 'Viaje Terrestre' | 'Legalización' | 'Reintegro';
    celular: number;
    cargo: string;
    ciudadOrigen: string;
    ciudadDestino: string;
    fechaSalida: Date | string;
    fechaRegreso: Date | string;
    requiereHospedaje: boolean;
    checkIn: Date | string;
    checkOut: Date | string;
    nochesHospedaje: number | string;
    motivoViaje: string;
    fechaNacimiento: Date | string;
    equiMano: boolean; // Podrías renombrar a equipajeMano
    equiCabina: boolean; // Podrías renombrar a equipajeCabina
    equiBodega: boolean; // Podrías renombrar a equipajeBodega
    ruta: 'soloida' | 'idayvuelta';
    rutaOrigen: string;
    rutaDestino: string;
    transPropio: boolean;
    otp: string;
    valorAnticipo?: number;
    totalGatos?: number; // ¿Typo? Cambiar a totalGastos si es correcto
    valorTotal?: number;
    gastosTerrestres: boolean;
    gTerrestresArchivos: any[];
    gastosCombustible: boolean;
    gCombustibleArchivos: any[];
    gastosTaxi: boolean;
    gTaxiArchivos: any[];
    gastosAlimentacion: boolean;
    gAlimentacionArchivos: any[];
    gastosOtros: boolean;
    gOtrosArchivos: any[];
    autorizarDescuento: boolean;
    firma: string;
  }