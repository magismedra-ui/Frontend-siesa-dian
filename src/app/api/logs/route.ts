import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

const BASE_URL = 'http://localhost:3000/api/v1'

export async function GET(request: NextRequest) {
	try {
		const authHeader = request.headers.get('authorization')
		
		if (!authHeader) {
			return NextResponse.json(
				{ message: 'No se proporcionó token de autenticación' },
				{ status: 401 }
			)
		}

		const searchParams = request.nextUrl.searchParams
		const params = new URLSearchParams()

		// Copiar todos los parámetros de consulta
		searchParams.forEach((value, key) => {
			params.append(key, value)
		})

		const queryString = params.toString()
		const url = `${BASE_URL}/logs${queryString ? `?${queryString}` : ''}`

		console.log('Proxy GET logs - URL:', url)
		console.log('Proxy GET logs - Headers:', { Authorization: authHeader ? 'Bearer ***' : 'No auth' })

		const response = await axios.get(url, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		console.log('Proxy GET logs - Response status:', response.status)
		console.log('Proxy GET logs - Response data type:', typeof response.data)
		console.log('Proxy GET logs - Response is array:', Array.isArray(response.data))

		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en GET logs:', error)
		
		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message = error.response?.data?.message || error.message || 'Error al obtener logs'
			console.error('Error detallado:', {
				status,
				message,
				responseData: error.response?.data,
				url: error.config?.url,
			})
			return NextResponse.json(
				{ 
					message,
					details: error.response?.data,
				}, 
				{ status }
			)
		}

		return NextResponse.json(
			{ 
				message: 'Error desconocido al obtener logs',
				error: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 }
		)
	}
}

