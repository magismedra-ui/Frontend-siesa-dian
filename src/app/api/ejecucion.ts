import axios from 'axios'
import { getToken } from './auth'

/**
 * Sube un archivo Excel al servidor
 * @param file - Archivo Excel a subir
 * @returns Respuesta del servidor
 */
export const uploadExcelFile = async (file: File): Promise<any> => {
	try {
		const token = getToken()
		if (!token) {
			throw new Error('No hay token de autenticación')
		}

		const formData = new FormData()
		formData.append('file', file)

		const response = await axios.post('/api/ejecucion/upload', formData, {
			headers: {
				'Authorization': `Bearer ${token}`,
				'Content-Type': 'multipart/form-data',
			},
		})

		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al subir el archivo'
			)
		}
		throw new Error('Error desconocido al subir el archivo')
	}
}

export interface EjecucionRequest {
	conciliacion_automatica: boolean
	tiempo_ejecucion: string
}

/**
 * Ejecuta un proceso
 * @param data - Datos de ejecución
 * @returns Respuesta del servidor
 */
export const ejecutarProceso = async (data: EjecucionRequest): Promise<any> => {
	try {
		const token = getToken()
		if (!token) {
			throw new Error('No hay token de autenticación')
		}

		const response = await axios.post('/api/ejecucion/ejecutar', data, {
			headers: {
				'Authorization': `Bearer ${token}`,
				'Content-Type': 'application/json',
			},
		})

		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al ejecutar el proceso'
			)
		}
		throw new Error('Error desconocido al ejecutar el proceso')
	}
}

