import axios from 'axios'

export interface LoginRequest {
	email: string
	password: string
}

export interface LoginResponse {
	token: string
}

export interface DecodedToken {
	nombre?: string
	rol?: string
	exp?: number
	iat?: number
}

/**
 * Realiza el login del usuario
 * @param credentials - Credenciales de acceso (email y password)
 * @returns Token JWT
 */
export const login = async (credentials: LoginRequest): Promise<string> => {
	try {
		// Usar la ruta API de Next.js como proxy para evitar problemas de CORS
		const response = await axios.post<LoginResponse>(
			'/api/auth/login',
			credentials,
			{
				headers: {
					'Content-Type': 'application/json',
				},
			}
		)

		return response.data.token
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message || 'Error al realizar el login'
			)
		}
		throw new Error('Error desconocido al realizar el login')
	}
}

/**
 * Guarda el token en localStorage con su tiempo de expiración
 * @param token - Token JWT a guardar
 */
export const saveToken = (token: string): void => {
	try {
		const decoded = decodeToken(token)
		
		if (decoded.exp) {
			const expirationTime = decoded.exp * 1000 // Convertir a milisegundos
			localStorage.setItem('auth_token', token)
			localStorage.setItem('token_expiration', expirationTime.toString())
			localStorage.setItem('user_nombre', decoded.nombre || '')
			localStorage.setItem('user_rol', decoded.rol || '')
		} else {
			// Si no hay expiración en el token, guardar indefinidamente
			localStorage.setItem('auth_token', token)
			localStorage.setItem('user_nombre', decoded.nombre || '')
			localStorage.setItem('user_rol', decoded.rol || '')
		}
		
		// Disparar evento personalizado para notificar cambio de autenticación
		if (typeof window !== 'undefined') {
			window.dispatchEvent(new CustomEvent('authChange', { detail: { authenticated: true } }))
		}
	} catch (error) {
		console.error('Error al guardar el token:', error)
		throw new Error('Error al guardar el token')
	}
}

/**
 * Decodifica un token JWT sin verificar la firma
 * @param token - Token JWT a decodificar
 * @returns Objeto con los datos decodificados del token
 */
export const decodeToken = (token: string): DecodedToken => {
	try {
		const base64Url = token.split('.')[1]
		if (!base64Url) {
			throw new Error('Token inválido')
		}

		const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
		const jsonPayload = decodeURIComponent(
			atob(base64)
				.split('')
				.map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
				.join('')
		)

		return JSON.parse(jsonPayload)
	} catch (error) {
		console.error('Error al decodificar el token:', error)
		throw new Error('Token inválido')
	}
}

/**
 * Obtiene el token almacenado en localStorage
 * @returns Token JWT o null si no existe o está expirado
 */
export const getToken = (): string | null => {
	try {
		const token = localStorage.getItem('auth_token')
		const expirationTime = localStorage.getItem('token_expiration')

		if (!token) {
			return null
		}

		// Verificar si el token está expirado
		if (expirationTime) {
			const expiration = parseInt(expirationTime, 10)
			if (Date.now() >= expiration) {
				clearAuthData()
				return null
			}
		}

		return token
	} catch (error) {
		console.error('Error al obtener el token:', error)
		return null
	}
}

/**
 * Obtiene el nombre del usuario desde localStorage
 * @returns Nombre del usuario o null
 */
export const getUserNombre = (): string | null => {
	return localStorage.getItem('user_nombre')
}

/**
 * Obtiene el rol del usuario desde localStorage
 * @returns Rol del usuario o null
 */
export const getUserRol = (): string | null => {
	return localStorage.getItem('user_rol')
}

/**
 * Verifica si el usuario está autenticado
 * @returns true si el token existe y no está expirado
 */
export const isAuthenticated = (): boolean => {
	return getToken() !== null
}

/**
 * Limpia todos los datos de autenticación de localStorage
 */
export const clearAuthData = (): void => {
	localStorage.removeItem('auth_token')
	localStorage.removeItem('token_expiration')
	localStorage.removeItem('user_nombre')
	localStorage.removeItem('user_rol')
	
	// Disparar evento personalizado para notificar cambio de autenticación
	if (typeof window !== 'undefined') {
		window.dispatchEvent(new CustomEvent('authChange', { detail: { authenticated: false } }))
	}
}

