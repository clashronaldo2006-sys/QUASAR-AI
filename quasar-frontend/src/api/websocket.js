export const connectSocket = (onMessage) => {
  const wsUrl = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8000/ws'
  const socket = new WebSocket(wsUrl)

  socket.onmessage = (event) => {
    try {
      const parsed = JSON.parse(event.data)
      onMessage?.(parsed)
    } catch (error) {
      console.error('Failed to parse websocket payload', error)
    }
  }

  return socket
}
