import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export async function POST(request: NextRequest) {
	try {
		const body = await request.json()

		// Validar que se envíen email y password
		if (!body.email || !body.password) {
			return NextResponse.json(
				{ message: 'Email y contraseña son requeridos' },
				{ status: 400 }
			)
		}

		// Hacer la petición al backend
		const response = await axios.post(
			'http://localhost:3000/api/v1/auth/login',
			{
				email: body.email,
				password: body.password,
			},
			{
				headers: {
					'Content-Type': 'application/json',
				},
			}
		)

		// Devolver el token al frontend
		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en login API route:', error)

		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message =
				error.response?.data?.message || 'Error al realizar el login'

			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al realizar el login' },
			{ status: 500 }
		)
	}
}

