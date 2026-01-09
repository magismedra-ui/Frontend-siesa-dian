import { NextRequest } from 'next/server'

const BASE_URL = 'http://localhost:3000/api/v1'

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
	const backendUrl = `${BASE_URL}/logs/stream${queryString ? `?${queryString}` : ''}`

	// Crear un stream que proxea la conexión al backend
	const encoder = new TextEncoder()
	const decoder = new TextDecoder()

	console.log('Proxy SSE - Conectando a:', backendUrl)
	console.log('Proxy SSE - Token presente:', !!tokenParam)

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
					controller.error(new Error(`Backend error: ${response.status} - ${errorText}`))
					return
				}

				if (!response.body) {
					console.error('Proxy SSE - No response body')
					controller.error(new Error('No response body'))
					return
				}

				const reader = response.body.getReader()
				console.log('Proxy SSE - Stream iniciado, leyendo datos...')

				const pump = async () => {
					try {
						let buffer = ''
						
						while (true) {
							const { done, value } = await reader.read()
							
							if (done) {
								console.log('Proxy SSE - Stream terminado')
								if (buffer) {
									// Enviar cualquier dato que quede en el buffer
									controller.enqueue(encoder.encode(buffer))
								}
								controller.close()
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
							
							// Enviar el chunk original al cliente
							controller.enqueue(value)
						}
					} catch (error) {
						console.error('Proxy SSE - Error leyendo stream:', error)
						controller.error(error)
					}
				}

				pump()
			} catch (error) {
				console.error('Proxy SSE - Error en fetch:', error)
				controller.error(error)
			}
		},
		cancel() {
			console.log('Proxy SSE - Stream cancelado')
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

