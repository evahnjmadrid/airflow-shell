import { io, type Socket } from 'socket.io-client'
import { env } from '../config/env'

let instance: Socket | null = null

export function getSocket(): Socket {
  if (!instance) {
    instance = io(env.apiUrl, {
      path: '/socket.io',
      auth: { api_key: env.apiKey },
      transports: ['websocket', 'polling'],
      autoConnect: false,
    })
  }
  return instance
}
