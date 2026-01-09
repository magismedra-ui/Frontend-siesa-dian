
import axios from "axios";

export const TokenDocuware = axios.create({
  baseURL: process.env.NEXT_PUBLIC_URL_TOKEN
});

export const axiosDocuware = axios.create({
  baseURL: process.env.NEXT_PUBLIC_URL_ARCHIVADOR, // Aquí colocamos la URL base para el API
  headers: {
    'Content-Type': 'application/json',
  },
  maxBodyLength: Infinity,
});


export const buscarAxiosDwInstance = (url: string, token: any) => {
  return axios.create({
    baseURL: url,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};


export const axiosInstanceFileDw = axios.create({
  headers: {
    'Accept': 'application/json',
  },
  maxBodyLength: Infinity,
});

export const registroaxiosInstanceDw = axios.create({
  headers: {
    'Accept': 'application/json',
  },
  maxBodyLength: Infinity,
});
