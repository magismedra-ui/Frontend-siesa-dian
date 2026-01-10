"use client";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@mui/material";
import { themeApp } from "@/utils/theme";
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <meta name="viewport" content="initial-scale=1, width=device-width" />
      <head>
        <title>RussellForms</title>
      </head>

      <body >
        <ThemeProvider theme={themeApp}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            {children}
          </LocalizationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
