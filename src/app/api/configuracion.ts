import axios from 'axios'
import { getToken } from './auth'

/**
 * Obtiene los headers con el token de autenticación
 */
const getAuthHeaders = () => {
	const token = getToken()
	if (!token) {
		throw new Error('No hay token de autenticación')
	}

	return {
		'Authorization': `Bearer ${token}`,
		'Content-Type': 'application/json',
	}
}

// ==================== INTERFACES ====================

export interface Parametro {
	id?: number
	clave: string
	valor: string
	tipo_dato: 'NUMERICO' | 'TEXTO' | 'BOOLEANO'
	descripcion: string
}

export interface Rol {
	id?: number
	nombre: string
	descripcion: string
}

export interface Usuario {
	id?: number
	estado: 'ACTIVO' | 'INACTIVO'
	nombre_completo: string
	email: string
	rol_id: number
	createdAt?: string
	updatedAt?: string
}

// ==================== PARAMETROS ====================

/**
 * Obtiene todos los parámetros
 */
export const getParametros = async (): Promise<Parametro[]> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.get('/api/configuracion/parametros', { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al obtener parámetros'
			)
		}
		throw new Error('Error desconocido al obtener parámetros')
	}
}

/**
 * Crea un nuevo parámetro
 */
export const createParametro = async (parametro: Parametro): Promise<Parametro> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.post('/api/configuracion/parametros', parametro, { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al crear parámetro'
			)
		}
		throw new Error('Error desconocido al crear parámetro')
	}
}

/**
 * Actualiza un parámetro existente
 */
export const updateParametro = async (id: number, parametro: Parametro): Promise<Parametro> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.put('/api/configuracion/parametros', { ...parametro, id }, { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al actualizar parámetro'
			)
		}
		throw new Error('Error desconocido al actualizar parámetro')
	}
}

// ==================== ROLES ====================

/**
 * Obtiene todos los roles
 */
export const getRoles = async (): Promise<Rol[]> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.get('/api/configuracion/roles', { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al obtener roles'
			)
		}
		throw new Error('Error desconocido al obtener roles')
	}
}

/**
 * Crea un nuevo rol
 */
export const createRol = async (rol: Rol): Promise<Rol> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.post('/api/configuracion/roles', rol, { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al crear rol'
			)
		}
		throw new Error('Error desconocido al crear rol')
	}
}

/**
 * Actualiza un rol existente
 */
export const updateRol = async (id: number, rol: Rol): Promise<Rol> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.put(`/api/configuracion/roles/${id}`, rol, { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al actualizar rol'
			)
		}
		throw new Error('Error desconocido al actualizar rol')
	}
}

/**
 * Elimina un rol
 */
export const deleteRol = async (id: number): Promise<void> => {
	try {
		const headers = getAuthHeaders()
		await axios.delete(`/api/configuracion/roles/${id}`, { headers })
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al eliminar rol'
			)
		}
		throw new Error('Error desconocido al eliminar rol')
	}
}

// ==================== USUARIOS ====================

/**
 * Obtiene todos los usuarios
 */
export const getUsuarios = async (): Promise<Usuario[]> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.get('/api/configuracion/usuarios', { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al obtener usuarios'
			)
		}
		throw new Error('Error desconocido al obtener usuarios')
	}
}

/**
 * Crea un nuevo usuario
 */
export const createUsuario = async (usuario: Usuario): Promise<Usuario> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.post('/api/configuracion/usuarios', usuario, { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al crear usuario'
			)
		}
		throw new Error('Error desconocido al crear usuario')
	}
}

/**
 * Actualiza un usuario existente
 */
export const updateUsuario = async (id: number, usuario: Usuario): Promise<Usuario> => {
	try {
		const headers = getAuthHeaders()
		const response = await axios.put(`/api/configuracion/usuarios/${id}`, usuario, { headers })
		return response.data
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al actualizar usuario'
			)
		}
		throw new Error('Error desconocido al actualizar usuario')
	}
}

/**
 * Elimina un usuario
 */
export const deleteUsuario = async (id: number): Promise<void> => {
	try {
		const headers = getAuthHeaders()
		await axios.delete(`/api/configuracion/usuarios/${id}`, { headers })
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al eliminar usuario'
			)
		}
		throw new Error('Error desconocido al eliminar usuario')
	}
}

