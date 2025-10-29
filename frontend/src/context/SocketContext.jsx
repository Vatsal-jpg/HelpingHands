// src/context/SocketContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const useSocket = () => {
    const context = useContext(SocketContext);
    if (!context) {
        throw new Error('useSocket must be used within SocketProvider');
    }
    return context;
};

export const SocketProvider = ({ children }) => {
    const { token, user } = useAuth();
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);

    const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

    useEffect(() => {
        if (token && user) {
            // Initialize socket connection
            const newSocket = io(SOCKET_URL, {
                auth: { token },
                query: { volunteerId: user._id },
                transports: ['websocket'],
                reconnectionAttempts: 5,
                reconnectionDelay: 2000,
            });

            newSocket.on('connect', () => {
                setIsConnected(true);
                console.log('✅ Connected to Socket.IO server:', newSocket.id);
            });

            newSocket.on('disconnect', (reason) => {
                setIsConnected(false);
                console.warn('⚠️ Socket disconnected:', reason);
            });

            newSocket.on('connect_error', (error) => {
                console.error('❌ Socket connection error:', error.message);
            });

            setSocket(newSocket);

            // Cleanup when unmounting or user logs out
            return () => {
                newSocket.disconnect();
                setSocket(null);
                setIsConnected(false);
            };
        }
    }, [token, user]);

    const emitEvent = (event, data) => {
        if (socket && isConnected) {
            socket.emit(event, data);
        } else {
            console.warn(`Cannot emit "${event}" — socket not connected`);
        }
    };

    const value = {
        socket,
        isConnected,
        emitEvent,
    };

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    );
};
