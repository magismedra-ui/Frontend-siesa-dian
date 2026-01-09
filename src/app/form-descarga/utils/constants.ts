import * as yup from "yup";
import dayjs from 'dayjs';
import { Formik, FormikHelpers } from "formik";

export type FormGestionGastosViajeValues = typeof FormGestionGastosViajeData;

export const FormGestionGastosViajeData = {

  //Campos Comunes
  cedula: "",
  solicitante: "",
  tipoSolicitud: '' as 'Viaje Aéreo' | 'Viaje Terrestre' | 'Legalización' | 'Reintegro',
  celular: "",
  ciudadOrigen: "",
  ciudadDestino: "",
  fechaSalida: '',
  fechaRegreso: '',
  requiereHospedaje: false,
  checkIn: "",
  checkOut: "",
  nochesHospedaje: "0",
  motivoViaje: "",
  //Campos Viaje Aéreo
  fechaNacimiento: "",
  equiMano: "false",
  equiCabina: "false",
  equiBodega: "false",

  ruta: "soloida",
  rutaOrigen: "",
  rutaDestino: "",

  //Campos Viaje Terrestre
  transPropio: false,
  //Campos Legalización
  otp: "",
  valorAnticipo: 800000,
  totalGastos: "",
  valorTotal: "",
  //Campos Tipo y Valor de los gastos 
  atLeastOneExpense: undefined as undefined, // Campo ficticio, no necesita valor
  gastosTerrestres: false,
  gTerrestresValor: "",
  gTerrestresArchivos: [],

  gastosCombustible: false,
  gCombustibleValor: "",
  gCombustibleArchivos: [],

  gastosTaxi: false,
  gTaxiValor: "",
  gTaxiArchivos: [],

  gastosAlimentacion: false,
  gAlimentacionValor: "",
  gAlimentacionArchivos: [],

  gastosOtros: false,
  gOtrosValor: "",
  gOtrosArchivos: [],

  verMontosAutorizados: false,

  //Campos Autorización
  autorizarDescuento: false,
  firma: null as string | null,
};

export const FormGestionGastosViajeValidation = yup.object({
  // Campos Comunes
  cedula:
    yup
      .string()
      .required('La cédula es requerida')
      .matches(/^[0-9]+$/, 'La cédula debe contener solo números'),

  solicitante:
    yup
      .string()
      .required('El nombre del solicitante es requerido')
      .matches(/^[a-zA-Z\s]+$/, 'El nombre solo debe contener letras y espacios'),

  tipoSolicitud:
    yup
      .string()
      .oneOf(['Viaje Aéreo', 'Viaje Terrestre', 'Legalización', 'Reintegro'])
      .required('Seleccione un tipo de solicitud'),

  celular:
    yup
      .number()
      .typeError('El celular debe ser un número')
      .required('El celular es requerido'),

  // Campos condicionales para Viaje Aéreo y Terrestre
  ciudadOrigen:
    yup
      .string()
      .when('tipoSolicitud', {
        is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre']
          .includes(val),
        then: (schema) => schema.required('La ciudad de origen es requerida'),
        otherwise: (schema) => schema.notRequired(),
      }),

  ciudadDestino:
    yup
      .string()
      .when('tipoSolicitud', {
        is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre']
          .includes(val),
        then: (schema) => schema.required('La ciudad de destino es requerida').test(
          'not-same-as-origen',
          'La ciudad de destino no puede ser la misma que la de origen',
          function (value) {
            return value !== this.parent.ciudadOrigen;
          }
        ),
        otherwise: (schema) => schema.notRequired(),
      }),

  fechaSalida:
    yup
      .string()
      .when('tipoSolicitud', {
        is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre']
          .includes(val),
        then: (schema) => schema.required('La fecha de salida es requerida').test({
          name: 'is-future-date',
          message: 'La fecha debe ser futura',
          test: (value: string | undefined): boolean => {
            if (!value) return false;
            const selectedDate = dayjs(value);
            return selectedDate.isAfter(dayjs());
          },
        }),
        otherwise: (schema) => schema.notRequired(),
      }),

  fechaRegreso:
    yup
      .string()
      .when('tipoSolicitud', {
        is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre']
          .includes(val),
        then: (schema) => schema.required('La fecha de regreso es requerida').test(
          'is-same-or-after-salida',
          'La fecha de regreso debe ser igual o posterior a la fecha de salida',
          function (value) {
            const { fechaSalida } = this.parent;
            return value && fechaSalida && (dayjs(value).isSame(dayjs(fechaSalida)) || dayjs(value).isAfter(dayjs(fechaSalida)));
          }
        ),
        otherwise: (schema) => schema.notRequired(),
      }),

  requiereHospedaje:
    yup.
      boolean(),

  checkIn:
    yup
      .string()
      .when('requiereHospedaje', {
        is: true,
        then: (schema) => schema.required('La fecha de checkin es requerida').test(
          'is-same-or-after-salida',
          'El Check In debe ser igual o posterior a la fecha de salida',
          function (value) {
            const { fechaSalida } = this.parent;
            return value && fechaSalida && (dayjs(value).isSame(dayjs(fechaSalida)) || dayjs(value).isAfter(dayjs(fechaSalida)));
          }
        ),
        otherwise: (schema) => schema.notRequired(),
      }),

  checkOut:
    yup
      .string()
      .when('requiereHospedaje', {
        is: true,
        then: (schema) => schema.required('La fecha de checkout es requerida').test(
          'is-after-checkin',
          'El Check Out debe ser posterior al Check In',
          function (value) {
            const { checkIn } = this.parent;
            return value && checkIn && dayjs(value).isAfter(dayjs(checkIn));
          }
        ),
        otherwise: (schema) => schema.notRequired(),
      }),

  nochesHospedaje:
    yup
      .number()
      .notRequired(),
  motivoViaje: yup.string().when('tipoSolicitud', {
    is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre']
      .includes(val),
    then: (schema) => schema.required('Por favor indique el motivo de su viaje'),
    otherwise: (schema) => schema.notRequired(),
  }),

  // Campos Viaje Aéreo
  fechaNacimiento:
    yup
      .string()
      .when('tipoSolicitud', {
        is: 'Viaje Aéreo',
        then: (schema) => schema.required('La fecha de nacimiento es requerida'),
        otherwise: (schema) => schema.notRequired(),
      }),

  equiMano:
    yup
      .boolean(),

  equiCabina:
    yup
      .boolean(),

  equiBodega:
    yup
      .boolean(),

  ruta: yup.string().oneOf(['soloida', 'idayvuelta']).notRequired(), // O required() si siempre debe tener un valor

  rutaOrigen: yup.string().when('ruta', {
    is: (value: string) => value === 'idayvuelta',
    then: (schema) => schema.required('La ciudad de origen es requerida'),
    otherwise: (schema) => schema.notRequired(),
  }),

  rutaDestino: yup.string().when('ruta', {
    is: (value: string) => value === 'idayvuelta',
    then: (schema) =>
      schema
        .required('La ciudad de destino es requerida')
        .test(
          'not-same-as-origen',
          'La ciudad de destino no puede ser la misma que la de origen',
          function (value: string | undefined): boolean {
            const { rutaOrigen } = this.parent;
            return value !== rutaOrigen;
          }
        ),
    otherwise: (schema) => schema.notRequired(),
  }),

  // Campos Viaje Terrestre
  transPropio:
    yup
      .boolean(),

  // Campos Legalización y Reintegro
  otp:
    yup
      .number()
      .typeError('El código OTP debe ser un número')
      .when('tipoSolicitud', {
        is: 'Legalización',
        then: (schema) =>
          schema.required('Debe ingresar el código OTP'),
        otherwise: (schema) => schema.notRequired(),
      }),

  valorAnticipo:
    yup
      .number()
      .notRequired(),

  totalGastos:
    yup
      .number()
      .notRequired(),

  valorTotal:
    yup
      .number()
      .notRequired(),

  // Campos de Gastos
  gastosTerrestres: yup.boolean(),
  gTerrestresValor: yup.number().when('gastosTerrestres', {
    is: true,
    then: (schema) => schema.required('Ingrese un valor para los gastos terrestres'),
    otherwise: (schema) => schema.notRequired(),
  }),
  gTerrestresArchivos: yup.array().when(['tipoSolicitud', 'gastosTerrestres'], {
    is: (tipoSolicitud: string, gastosTerrestres: boolean) =>
      ['Legalización', 'Reintegro'].includes(tipoSolicitud) && gastosTerrestres,
    then: (schema) =>
      schema
        .min(1, 'Debe subir al menos un archivo para los gastos terrestres')
        .of(
          yup.mixed<File>().test({
            name: 'fileType',
            message: 'Solo se permiten archivos PDF, JPG o PNG',
            test: (file) => file && ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type),
          }).test({
            name: 'fileSize',
            message: 'El archivo excede el tamaño máximo de 5MB',
            test: (file) => file && file.size <= 5 * 1024 * 1024,
          })
        ),
    otherwise: (schema) => schema.notRequired(),
  }),

  gastosCombustible: yup.boolean(),
  gCombustibleValor: yup.number().when('gastosCombustible', {
    is: true,
    then: (schema) => schema.required('Ingrese un valor para los gastos de combustible'),
    otherwise: (schema) => schema.notRequired(),
  }),
  gCombustibleArchivos: yup.array().when(['tipoSolicitud', 'gastosCombustible'], {
    is: (tipoSolicitud: string, gastosCombustible: boolean) =>
      ['Legalización', 'Reintegro'].includes(tipoSolicitud) && gastosCombustible,
    then: (schema) =>
      schema
        .min(1, 'Debe subir al menos un archivo para los gastos de combustible')
        .of(
          yup.mixed<File>().test({
            name: 'fileType',
            message: 'Solo se permiten archivos PDF, JPG o PNG',
            test: (file) => file && ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type),
          }).test({
            name: 'fileSize',
            message: 'El archivo excede el tamaño máximo de 5MB',
            test: (file) => file && file.size <= 5 * 1024 * 1024,
          })
        ),
    otherwise: (schema) => schema.notRequired(),
  }),

  gastosTaxi: yup.boolean(),
  gTaxiValor: yup.number().when('gastosTaxi', {
    is: true,
    then: (schema) => schema.required('Ingrese un valor para los gastos de taxi'),
    otherwise: (schema) => schema.notRequired(),
  }),
  gTaxiArchivos: yup.array().when(['tipoSolicitud', 'gastosTaxi'], {
    is: (tipoSolicitud: string, gastosTaxi: boolean) =>
      ['Legalización', 'Reintegro'].includes(tipoSolicitud) && gastosTaxi,
    then: (schema) =>
      schema
        .min(1, 'Debe subir al menos un archivo para los gastos de taxi')
        .of(
          yup.mixed<File>().test({
            name: 'fileType',
            message: 'Solo se permiten archivos PDF, JPG o PNG',
            test: (file) => file && ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type),
          }).test({
            name: 'fileSize',
            message: 'El archivo excede el tamaño máximo de 5MB',
            test: (file) => file && file.size <= 5 * 1024 * 1024,
          })
        ),
    otherwise: (schema) => schema.notRequired(),
  }),

  gastosAlimentacion: yup.boolean(),
  gAlimentacionValor: yup.number().when('gastosAlimentacion', {
    is: true,
    then: (schema) => schema.required('Ingrese un valor para los gastos de alimentación'),
    otherwise: (schema) => schema.notRequired(),
  }),
  gAlimentacionArchivos: yup.array().when(['tipoSolicitud', 'gastosAlimentacion'], {
    is: (tipoSolicitud: string, gastosAlimentacion: boolean) =>
      ['Legalización', 'Reintegro'].includes(tipoSolicitud) && gastosAlimentacion,
    then: (schema) =>
      schema
        .min(1, 'Debe subir al menos un archivo para los gastos de alimentación')
        .of(
          yup.mixed<File>().test({
            name: 'fileType',
            message: 'Solo se permiten archivos PDF, JPG o PNG',
            test: (file) => file && ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type),
          }).test({
            name: 'fileSize',
            message: 'El archivo excede el tamaño máximo de 5MB',
            test: (file) => file && file.size <= 5 * 1024 * 1024,
          })
        ),
    otherwise: (schema) => schema.notRequired(),
  }),

  gastosOtros: yup.boolean(),
  gOtrosValor: yup.number().when('gastosOtros', {
    is: true,
    then: (schema) => schema.required('Ingrese un valor para otros gastos'),
    otherwise: (schema) => schema.notRequired(),
  }),
  gOtrosArchivos: yup.array().when(['tipoSolicitud', 'gastosOtros'], {
    is: (tipoSolicitud: string, gastosOtros: boolean) =>
      ['Legalización', 'Reintegro'].includes(tipoSolicitud) && gastosOtros,
    then: (schema) =>
      schema
        .min(1, 'Debe subir al menos un archivo para otros gastos')
        .of(
          yup.mixed<File>().test({
            name: 'fileType',
            message: 'Solo se permiten archivos PDF, JPG o PNG',
            test: (file) => file && ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type),
          }).test({
            name: 'fileSize',
            message: 'El archivo excede el tamaño máximo de 5MB',
            test: (file) => file && file.size <= 5 * 1024 * 1024,
          })
        ),
    otherwise: (schema) => schema.notRequired(),
  }),

  verMontosAutorizados:
    yup
      .boolean(),

  // Autorización
  autorizarDescuento:
    yup
      .boolean()
      .when('tipoSolicitud', {
        is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre'].includes(val),
        then: (schema) => schema.oneOf([true], 'Debe autorizar el descuento').required('Debe autorizar el descuento'),
        otherwise: (schema) => schema.notRequired(),
      }),

  firma: yup.string().nullable().when('tipoSolicitud', {
    is: (val: string) => ['Viaje Aéreo', 'Viaje Terrestre'].includes(val),
    then: (schema) =>
      schema
        .required('Debe firmar el documento antes de enviar')
        .test({
          name: 'is-not-empty',
          message: 'La firma no puede estar vacía',
          test: (value: string | null): boolean => {
            return value !== null && value !== '' && value.trim().length > 0;
          },
        }),
    otherwise: (schema) => schema.notRequired(),
  }),
}).test(
  'at-least-one-expense',
  'Debe seleccionar al menos un tipo de gasto',
  function (values) {
    const {
      gastosTerrestres,
      gastosCombustible,
      gastosTaxi,
      gastosAlimentacion,
      gastosOtros,
    } = values;
    const hasAtLeastOneExpense =
      gastosTerrestres ||
      gastosCombustible ||
      gastosTaxi ||
      gastosAlimentacion ||
      gastosOtros;
    return hasAtLeastOneExpense || this.createError({
      path: 'atLeastOneExpense', // Campo ficticio
      message: 'Debe seleccionar al menos un tipo de gasto',
    });
  }
);