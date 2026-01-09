import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

const BASE_URL = 'http://localhost:3000/api/v1'

export async function PUT(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	try {
		const authHeader = request.headers.get('authorization')
		const body = await request.json()
		const id = params.id
		
		if (!authHeader) {
			return NextResponse.json(
				{ message: 'No se proporcionó token de autenticación' },
				{ status: 401 }
			)
		}

		const response = await axios.put(`${BASE_URL}/roles/${id}`, body, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		return NextResponse.json(response.data, { status: 200 })
	} catch (error) {
		console.error('Error en PUT roles:', error)
		
		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message = error.response?.data?.message || 'Error al actualizar rol'
			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al actualizar rol' },
			{ status: 500 }
		)
	}
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	try {
		const authHeader = request.headers.get('authorization')
		const id = params.id
		
		if (!authHeader) {
			return NextResponse.json(
				{ message: 'No se proporcionó token de autenticación' },
				{ status: 401 }
			)
		}

		await axios.delete(`${BASE_URL}/roles/${id}`, {
			headers: {
				'Authorization': authHeader,
				'Content-Type': 'application/json',
			},
		})

		return NextResponse.json({ message: 'Rol eliminado correctamente' }, { status: 200 })
	} catch (error) {
		console.error('Error en DELETE roles:', error)
		
		if (axios.isAxiosError(error)) {
			const status = error.response?.status || 500
			const message = error.response?.data?.message || 'Error al eliminar rol'
			return NextResponse.json({ message }, { status })
		}

		return NextResponse.json(
			{ message: 'Error desconocido al eliminar rol' },
			{ status: 500 }
		)
	}
}

