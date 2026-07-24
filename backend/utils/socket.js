import { Server } from 'socket.io';
import { verifyToken } from '../middleware/auth.js';
import Conversation from '../models/Conversation.js';

function getCookieToken(cookieHeader) {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/(?:^|;\s*)token=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function initializeSocket(server) {
  const clientOrigin = process.env.CLIENT_URL || 'http://localhost:5173';

  const io = new Server(server, {
    cors: {
      origin: clientOrigin,
      credentials: true,
    },
  });

  const onlineUsers = new Map();

  io.use((socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        getCookieToken(socket.handshake.headers?.cookie);

      if (!token) return next(new Error('Authentication required'));

      const decoded = verifyToken(token);
      socket.userId = decoded.id.toString();
      next();
    } catch {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket) => {
    onlineUsers.set(socket.userId, socket.id);

    socket.on('join_conversation', async (conversationId) => {
      try {
        const conversation = await Conversation.findById(conversationId);
        if (!conversation) return;

        const isParticipant = conversation.participants.some(
          (id) => id.toString() === socket.userId
        );
        if (!isParticipant) return;

        socket.join(conversationId);
      } catch {
        // ignore invalid conversation joins
      }
    });

    socket.on('send_message', async ({ conversationId, text }) => {
      try {
        if (!text?.trim()) return;

        const conversation = await Conversation.findById(conversationId);
        if (!conversation) return;

        const isParticipant = conversation.participants.some(
          (id) => id.toString() === socket.userId
        );
        if (!isParticipant) return;

        const message = { sender: socket.userId, text: text.trim(), seen: false };
        conversation.messages.push(message);
        conversation.lastMessage = text.trim();
        await conversation.save();

        const newMsg = conversation.messages[conversation.messages.length - 1];
        io.to(conversationId).emit('new_message', {
          _id: newMsg._id,
          sender: socket.userId,
          text: text.trim(),
          seen: false,
          createdAt: newMsg.createdAt,
        });
      } catch (err) {
        socket.emit('error', { message: err.message });
      }
    });

    socket.on('typing', ({ conversationId, userName }) => {
      socket.to(conversationId).emit('user_typing', userName);
    });

    socket.on('mark_seen', async (conversationId) => {
      const conversation = await Conversation.findById(conversationId);
      if (!conversation) return;

      const isParticipant = conversation.participants.some(
        (id) => id.toString() === socket.userId
      );
      if (!isParticipant) return;

      conversation.messages.forEach((msg) => {
        if (msg.sender.toString() !== socket.userId) msg.seen = true;
      });
      await conversation.save();
      io.to(conversationId).emit('messages_seen');
    });

    socket.on('disconnect', () => {
      if (onlineUsers.get(socket.userId) === socket.id) {
        onlineUsers.delete(socket.userId);
      }
    });
  });

  return io;
}
