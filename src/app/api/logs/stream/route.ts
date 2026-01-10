import { NextRequest } from 'next/server'

/**
 * Obtiene la URL base del API desde las variables de entorno
 */
const getApiBaseUrl = (): string => {
	const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL

	if (!baseUrl) {
		throw new Error(
			'NEXT_PUBLIC_API_BASE_URL no está definida en las variables de entorno. ' +
			'Por favor, crea un archivo .env.local con NEXT_PUBLIC_API_BASE_URL=http://localhost:3000'
		)
	}

	return baseUrl.replace(/\/$/, '')
}

export async function GET(request: NextRequest) {
	// Obtener token de query params (EventSource no permite headers personalizados)
	const tokenParam = request.nextUrl.searchParams.get('token')
	
	if (!tokenParam) {
		return new Response(
			JSON.stringify({ message: 'No se proporcionó token de autenticación' }),
			{ 
				status: 401,
				headers: { 'Content-Type': 'application/json' }
			}
		)
	}

	const searchParams = request.nextUrl.searchParams
	const params = new URLSearchParams()

	// Copiar todos los parámetros de consulta excepto token (lo manejamos en el header)
	searchParams.forEach((value, key) => {
		if (key !== 'token') {
			params.append(key, value)
		}
	})

	const queryString = params.toString()
	const baseUrl = getApiBaseUrl()
	const backendUrl = `${baseUrl}/api/v1/logs/stream${queryString ? `?${queryString}` : ''}`

	// Crear un stream que proxea la conexión al backend
	const encoder = new TextEncoder()
	const decoder = new TextDecoder()

	console.log('Proxy SSE - Conectando a:', backendUrl)
	console.log('Proxy SSE - Token presente:', !!tokenParam)

	let reader: ReadableStreamDefaultReader<Uint8Array> | null = null
	let isStreamClosed = false

	const stream = new ReadableStream({
		async start(controller) {
			try {
				const response = await fetch(backendUrl, {
					headers: {
						'Authorization': `Bearer ${tokenParam}`,
						'Accept': 'text/event-stream',
					},
				})

				console.log('Proxy SSE - Response status:', response.status)
				console.log('Proxy SSE - Response headers:', Object.fromEntries(response.headers.entries()))

				if (!response.ok) {
					const errorText = await response.text()
					console.error('Proxy SSE - Backend error:', response.status, errorText)
					isStreamClosed = true
					try {
						controller.error(new Error(`Backend error: ${response.status} - ${errorText}`))
					} catch (err) {
						// Controller ya estaba cerrado, ignorar
					}
					return
				}

				if (!response.body) {
					console.error('Proxy SSE - No response body')
					isStreamClosed = true
					try {
						controller.error(new Error('No response body'))
					} catch (err) {
						// Controller ya estaba cerrado, ignorar
					}
					return
				}

				reader = response.body.getReader()
				console.log('Proxy SSE - Stream iniciado, leyendo datos...')

				const pump = async () => {
					try {
						let buffer = ''
						
						while (!isStreamClosed) {
							const { done, value } = await reader!.read()
							
							if (done) {
								console.log('Proxy SSE - Stream terminado')
								if (buffer && !isStreamClosed) {
									try {
										// Enviar cualquier dato que quede en el buffer
										controller.enqueue(encoder.encode(buffer))
									} catch (err) {
										// Controller ya estaba cerrado, ignorar
									}
								}
								isStreamClosed = true
								try {
									controller.close()
								} catch (err) {
									// Controller ya estaba cerrado, ignorar
								}
								break
							}

							if (isStreamClosed) {
								break
							}

							// Decodificar el chunk y agregar al buffer
							const chunk = decoder.decode(value, { stream: true })
							buffer += chunk
							
							// Procesar líneas completas
							const lines = buffer.split('\n')
							buffer = lines.pop() || '' // Guardar la última línea incompleta
							
							for (const line of lines) {
								if (line.trim()) {
									console.log('Proxy SSE - Línea recibida:', line)
								}
							}
							
							// Enviar el chunk original al cliente solo si el stream no está cerrado
							if (!isStreamClosed) {
								try {
									controller.enqueue(value)
								} catch (err) {
									// Controller ya estaba cerrado
									console.log('Proxy SSE - Controller cerrado, deteniendo pump')
									isStreamClosed = true
									break
								}
							}
						}
					} catch (error: any) {
						// Ignorar errores si el stream ya está cerrado o cancelado
						if (error?.name !== 'AbortError' && !isStreamClosed) {
							console.error('Proxy SSE - Error leyendo stream:', error)
							isStreamClosed = true
							try {
								controller.error(error)
							} catch (err) {
								// Controller ya estaba cerrado, ignorar
							}
						}
					} finally {
						// Asegurar que el reader se libere
						if (reader) {
							try {
								await reader.cancel()
							} catch (err) {
								// Reader ya cancelado, ignorar
							}
							try {
								reader.releaseLock()
							} catch (err) {
								// Reader ya liberado, ignorar
							}
						}
					}
				}

				pump()
			} catch (error) {
				console.error('Proxy SSE - Error en fetch:', error)
				isStreamClosed = true
				try {
					controller.error(error)
				} catch (err) {
					// Controller ya estaba cerrado, ignorar
				}
			}
		},
		cancel() {
			console.log('Proxy SSE - Stream cancelado')
			isStreamClosed = true
			if (reader) {
				reader.cancel().catch(() => {
					// Ignorar errores al cancelar
				})
			}
		},
	})

	return new Response(stream, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache, no-transform',
			'Connection': 'keep-alive',
			'X-Accel-Buffering': 'no',
		},
	})
}

