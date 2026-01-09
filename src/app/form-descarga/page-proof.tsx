"use client"; // Agrega esta línea al inicio del archivo

import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { esES } from '@mui/x-date-pickers/locales'; // Para textos en español
import 'dayjs/locale/es'; // Configura Day.js en español
import dayjs, { Dayjs } from 'dayjs'; // Importamos Dayjs para el tipo

export default function MiFormulario() {
  // Definimos el estado con el tipo correcto: Dayjs | null
  const [valueDate, setValueDate] = useState<Dayjs | null>(null);

  return (
    <Grid item xs={12} md={3}>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="es" // Configura Day.js en español
        localeText={esES.components.MuiLocalizationProvider.defaultProps.localeText} // Textos de MUI en español
      >
        <DatePicker
          label="Fecha de Salida"
          value={valueDate}
          onChange={(newValue) => setValueDate(newValue)} // Ahora newValue es compatible con setValueDate
          disablePast
          openTo="day" // Abre directamente en la vista de días
          views={['year', 'month', 'day']} // Permite navegar por año, mes y día
          slotProps={{
            textField: {
              fullWidth: true,
              variant: 'filled',
            },
            // Personalizamos el modal (Dialog)
            dialog: {
              sx: {
                '& .MuiDialog-paper': {
                  borderRadius: '8px',
                  backgroundColor: '#fff', // Fondo blanco para el calendario
                },
                '& .MuiDialogActions-root': {
                  padding: '16px',
                  '& .MuiButton-root': {
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    color: '#1976d2',
                  },
                },
              },
            },
            // Definimos las acciones del modal (botones "CANCELAR" y "ACEPTAR")
            actionBar: {
              actions: ['cancel', 'accept'], // Botones "CANCELAR" y "ACEPTAR"
            },
          }}
        />
      </LocalizationProvider>
    </Grid>
  );
}