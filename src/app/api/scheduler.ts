import axios from 'axios'
import { getToken } from './auth'

export interface SchedulerConfigRequest {
	schedulerEnabled: boolean | null
	cronExpressionn: string
}

/**
 * Configura el scheduler del sistema
 * @param data - Configuración del scheduler
 * @returns Respuesta del servidor
 */
export const configurarScheduler = async (
	data: SchedulerConfigRequest
): Promise<any> => {
	try {
		const token = getToken()
		if (!token) {
			throw new Error('No hay token de autenticación')
		}

		const response = await axios.post('/api/scheduler/config', data, {
			headers: {
				'Authorization': `Bearer ${token}`,
				'Content-Type': 'application/json',
			},
		})

		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al configurar el scheduler'
			)
		}
		throw new Error('Error desconocido al configurar el scheduler')
	}
}
