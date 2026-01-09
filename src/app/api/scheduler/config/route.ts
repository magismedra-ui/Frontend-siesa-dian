import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export async function POST(request: NextRequest) {
	try {
		const body = await request.json()
		const { schedulerEnabled, cronExpressionn } = body

		// Validar campos requeridos
		if (cronExpressionn === undefined || cronExpressionn === '') {
			return NextResponse.json(
				{ message: 'El campo cronExpressionn es requerido' },
				{ status: 400 }
			)
		}

		// Obtener el token del header de autorización
		const authHeader = request.headers.get('authorization')
		if (!authHeader) {
			return NextResponse.json(
				{ message: 'No se proporcionó token de autenticación' },
				{ status: 401 }
			)
		}

		// Preparar el body para el backend
		// schedulerEnabled puede ser: true (Automatico), false (Manual), null (Pausar)
		const backendBody: {
			schedulerEnabled: boolean | null
			cronExpressionn: string
		} = {
			schedulerEnabled:
				schedulerEnabled === null
					? null
					: typeof schedulerEnabled === 'boolean'
					? schedulerEnabled
					: schedulerEnabled === true,
			cronExpressionn,
		}

		// Hacer la petición al backend
		const backendUrl = 'http://localhost:3000/api/v1/scheduler/config'
		const response = await axios.post(backendUrl, backendBody, {
			headers: {
				'Content-Type': 'application/json',
				Authorization: authHeader,
			},
		})

		return NextResponse.json(response.data, { status: response.status })
	} catch (error: any) {
		console.error('Error en /api/scheduler/config:', error)
		if (axios.isAxiosError(error)) {
			return NextResponse.json(
				{
					message:
						error.response?.data?.message ||
						'Error al configurar el scheduler',
				},
				{ status: error.response?.status || 500 }
			)
		}
		return NextResponse.json(
			{ message: 'Error desconocido al configurar el scheduler' },
			{ status: 500 }
		)
	}
}
