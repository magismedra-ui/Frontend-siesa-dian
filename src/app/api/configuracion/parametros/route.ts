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

		const response = await axios.get(`${BASE_URL}/parametros`, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en GET parametros:', error)
		
		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message = error.response?.data?.message || 'Error al obtener parámetros'
			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al obtener parámetros' },
			{ status: 500 }
		)
	}
}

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

		const response = await axios.post(`${BASE_URL}/parametros`, body, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		return NextResponse.json(response.data, { status: 201 })
	} catch (error) {
		console.error('Error en POST parametros:', error)
		
		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message = error.response?.data?.message || 'Error al crear parámetro'
			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al crear parámetro' },
			{ status: 500 }
		)
	}
}

export async function PUT(request: NextRequest) {
	try {
		const authHeader = request.headers.get('authorization')
		const body = await request.json()
		
		if (!authHeader) {
			return NextResponse.json(
				{ message: 'No se proporcionó token de autenticación' },
				{ status: 401 }
			)
		}

		const response = await axios.put(`${BASE_URL}/parametros`, body, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en PUT parametros:', error)
		
		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message = error.response?.data?.message || 'Error al actualizar parámetro'
			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al actualizar parámetro' },
			{ status: 500 }
		)
	}
}

