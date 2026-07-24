import { io } from 'socket.io-client';

let socket = null;

export function createSocketConnection() {
  if (!socket) {
    // Same-origin in production; Vite proxy / same host in local smoke tests
    const url =
      typeof location !== 'undefined' && location.hostname === 'localhost'
        ? 'http://localhost:5000'
        : undefined;

    socket = io(url, {
      withCredentials: true,
      autoConnect: false,
    });
  }
  return socket;
}

export function connectSocket() {
  const s = createSocketConnection();
  if (!s.connected) s.connect();
  return s;
}

export function getSocket() {
  return createSocketConnection();
}

export function disconnectSocket() {
  if (socket?.connected) socket.disconnect();
}
