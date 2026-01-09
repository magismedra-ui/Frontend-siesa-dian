import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams
		const page = searchParams.get('page') || '1'
		const limit = searchParams.get('limit') || '10'

		// Obtener el token del header Authorization
		const authHeader = request.headers.get('authorization')
		if (!authHeader) {
			return NextResponse.json(
				{ message: 'Token de autenticación requerido' },
				{ status: 401 }
			)
		}

		// Construir URL con parámetros de paginación
		const params = new URLSearchParams()
		params.append('page', page)
		params.append('limit', limit)

		const url = `http://localhost:3000/api/v1/resultados?${params.toString()}`

		// Hacer la petición al backend
		const response = await axios.get(url, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en resultados API route:', error)

		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message =
				error.response?.data?.message || 'Error al obtener resultados'

			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al obtener resultados' },
			{ status: 500 }
		)
	}
}
