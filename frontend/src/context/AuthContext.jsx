import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [role, setRole] = useState(localStorage.getItem('role')); // store user type
    const [loading, setLoading] = useState(true);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    // Update axios auth header when token changes
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            localStorage.setItem('token', token);
        } else {
            delete axios.defaults.headers.common['Authorization'];
            localStorage.removeItem('token');
        }
    }, [token]);

    // Verify existing token on mount
    useEffect(() => {
        const verifyToken = async () => {
            const savedToken = localStorage.getItem('token');
            const savedRole = localStorage.getItem('role');

            if (savedToken && savedRole) {
                try {
                    const { data } = await axios.get(`${API_URL}/${savedRole}s/profile`, {
                        headers: { Authorization: `Bearer ${savedToken}` }
                    });

                    if (data.success) {
                        setUser(data[savedRole]); // dynamically pick volunteer/admin/etc.
                        setRole(savedRole);
                        setToken(savedToken);
                    } else {
                        localStorage.removeItem('token');
                        localStorage.removeItem('role');
                    }
                } catch (error) {
                    console.error('Token verification failed:', error);
                    localStorage.removeItem('token');
                    localStorage.removeItem('role');
                    setToken(null);
                }
            }
            setLoading(false);
        };

        verifyToken();
    }, []);

    // Register
    const register = async (userData, userRole) => {
        try {
            const { data } = await axios.post(`${API_URL}/${userRole}s/register-${userRole}`, userData);

            if (data.success) {
                setUser(data[userRole]);
                setRole(userRole);
                setToken(data.token);
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', userRole);
                return { success: true, message: data.message };
            }
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed',
            };
        }
    };

    // Login
    const login = async (credentials, userRole) => {
        try {
            const { data } = await axios.post(`${API_URL}/${userRole}s/login-${userRole}`, credentials);

            if (data.success) {
                setUser(data[userRole]);
                setRole(userRole);
                setToken(data.token);
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', userRole);
                return { success: true, message: data.message };
            }
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    };

    // Logout
    const logout = async () => {
        try {
            if (role) await axios.post(`${API_URL}/${role}s/logout-${role}`);
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setUser(null);
            setToken(null);
            setRole(null);
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            delete axios.defaults.headers.common['Authorization'];
        }
    };

    // Update profile
    const updateProfile = async (updates) => {
        try {
            if (!role) throw new Error('User role missing');

            const { data } = await axios.put(`${API_URL}/${role}s/profile`, updates);

            if (data.success) {
                setUser(data[role]);
                return { success: true, message: data.message };
            }
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Update failed',
            };
        }
    };

    const value = {
        user,
        token,
        role,
        loading,
        register,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
