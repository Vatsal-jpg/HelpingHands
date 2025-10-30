// backend/utils/socket.js
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';

let io;

export const initSocket = (httpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL || 'http://localhost:3000',
            credentials: true,
            methods: ['GET', 'POST']
        },
        pingTimeout: 60000,
        pingInterval: 25000
    });

    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) return next(new Error('Authentication required'));
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            socket.userId = decoded.id;
            socket.userRole = decoded.role;
            next();
        } catch {
            next(new Error('Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`✅ User connected: ${socket.userId}`);

        socket.join(`user-${socket.userId}`);

        socket.on('join-leaderboard', () => socket.join('leaderboard'));
        socket.on('join-event', (eventId) => socket.join(`event-${eventId}`));
        socket.on('leave-event', (eventId) => socket.leave(`event-${eventId}`));
        socket.on('join-community', (communityId) => socket.join(`community-${communityId}`));

        socket.on('disconnect', () => {
            console.log(`❌ User disconnected: ${socket.userId}`);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) throw new Error('Socket.IO not initialized');
    return io;
};

export const emitToUser = (userId, event, data) => io?.to(`user-${userId}`).emit(event, data);
export const emitToEvent = (eventId, event, data) => io?.to(`event-${eventId}`).emit(event, data);
export const emitToLeaderboard = (event, data) => io?.to('leaderboard').emit(event, data);
export const emitToCommunity = (communityId, event, data) => io?.to(`community-${communityId}`).emit(event, data);
export const broadcastToAll = (event, data) => io?.emit(event, data);
