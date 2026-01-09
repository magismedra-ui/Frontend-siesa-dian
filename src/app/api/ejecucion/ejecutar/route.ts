import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

const BASE_URL = 'http://localhost:3000/api/v1'

export async function POST(request: NextRequest) {
	try {
		const authHeader = request.headers.get('authorization')
		const body = await request.json()

		if (!authHeader) {
			return NextResponse.json(
				{ message: 'No se proporcionó token de autenticación' },
				{ status: 401 }
			)
		}

		// Aquí puedes agregar el endpoint real cuando esté disponible
		const response = await axios.post(
			`${BASE_URL}/procesos/ejecutar`,
			body,
			{
				headers: {
					'Authorization': authHeader,
					'Content-Type': 'application/json',
				},
			}
		)

		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en ejecutar:', error)

		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message =
				error.response?.data?.message || 'Error al ejecutar el proceso'
			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al ejecutar el proceso' },
			{ status: 500 }
		)
	}
}

