import { clientHttpClient, isAxiosError } from '@/lib/http'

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
		const response = await clientHttpClient.post('/api/scheduler/config', data)

		return response.data
	} catch (error) {
		if (isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al configurar el scheduler'
			)
		}
		throw new Error('Error desconocido al configurar el scheduler')
	}
}
