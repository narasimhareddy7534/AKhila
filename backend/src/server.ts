import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.routes';
import inventoryRoutes from './routes/inventory.routes';
import soldierRoutes from './routes/soldier.routes';
import missionRoutes from './routes/mission.routes';
import notificationRoutes from './routes/notification.routes';

import { errorHandler } from './middlewares/error.middleware';
import { setupSocketHandlers } from './socket/socket.handler';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: process.env.FRONTEND_URL || 'http://localhost:5173',
        credentials: true,
    },
});

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Army Logistics API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/soldiers', soldierRoutes);
app.use('/api/missions', missionRoutes);
app.use('/api/notifications', notificationRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Setup Socket.io
setupSocketHandlers(io);

// Make io available globally
export { io };

// Start server
const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 Socket.io server ready`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});

export default app;
