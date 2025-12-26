import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';

export const setupSocketHandlers = (io: Server) => {
    // Authentication middleware for Socket.io
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error('Authentication error'));
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;
            socket.data.user = decoded;
            next();
        } catch (error) {
            next(new Error('Authentication error'));
        }
    });

    io.on('connection', (socket) => {
        const userId = socket.data.user.id;
        console.log(`User connected: ${userId}`);

        // Join user-specific room
        socket.join(`user:${userId}`);

        // Handle disconnection
        socket.on('disconnect', () => {
            console.log(`User disconnected: ${userId}`);
        });
    });

    return io;
};

// Helper function to emit notifications
export const emitNotification = (io: Server, userId: string, notification: any) => {
    io.to(`user:${userId}`).emit('notification', notification);
};

// Helper function to broadcast to all admins/commanders
export const broadcastToAdmins = (io: Server, notification: any, userIds: string[]) => {
    userIds.forEach((userId) => {
        io.to(`user:${userId}`).emit('notification', notification);
    });
};
