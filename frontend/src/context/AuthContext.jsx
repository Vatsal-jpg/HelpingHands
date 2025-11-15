// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

  // ---- Token Handling ----
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
      console.info("[Auth] Token set in axios headers");
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
      console.warn("[Auth] Token cleared from headers");
    }
  }, [token]);

  // ---- Verify Token on Mount ----
  useEffect(() => {
    const verifyToken = async () => {
      const savedToken = localStorage.getItem("token");
      const savedRole = localStorage.getItem("role");

      console.debug("[Auth] Verifying stored credentials:", {
        hasToken: !!savedToken,
        role: savedRole,
      });

      if (savedToken && savedRole) {
        try {
          const { data } = await axios.get(
            `${API_URL}/${savedRole}s/profile-${savedRole}`,
            { headers: { Authorization: `Bearer ${savedToken}` } }
          );

          if (data.success) {
            console.info("[Auth] Token verification successful");
            setUser(data[savedRole]);
            setRole(savedRole);
            setToken(savedToken);
          } else {
            console.warn("[Auth] Invalid token, clearing storage");
            localStorage.removeItem("token");
            localStorage.removeItem("role");
          }
        } catch (error) {
          console.error("[Auth] Token verification failed:", error.message);
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          setToken(null);
        }
      }
      setLoading(false);
    };

    verifyToken();
  }, []);

  // ---- Register ----
  const register = async (userData, userRole) => {
    try {
      console.debug(`[Auth] Registering ${userRole} with`, userData);
      // Special handling for company registration to use 'companies' instead of 'companys'
      const endpoint = userRole === 'company' 
        ? `${API_URL}/companies/register-company`
        : `${API_URL}/${userRole}s/register-${userRole}`;
      const { data } = await axios.post(endpoint, userData);

      if (data.success) {
        console.info(`[Auth] ${userRole} registration successful`);
        setUser(data[userRole]);
        setRole(userRole);
        setToken(data.token);
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", userRole);
        localStorage.setItem("userId", data[userRole]._id); 
        return { success: true, message: data.message };
      }
    } catch (error) {
      console.error("[Auth] Registration failed:", error.message);
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed",
      };
    }
  };

  // ---- Login ----
  const login = async (credentials, userRole) => {
    try {
      console.debug(`[Auth] Logging in as ${userRole}`);
      const endpoint = userRole === 'company' 
        ? `${API_URL}/companies/login-company`
        : `${API_URL}/${userRole}s/login-${userRole}`;
      const { data } = await axios.post(endpoint, credentials);

      if (data.success) {
        console.info(`[Auth] ${userRole} login successful`);
        setUser(data[userRole]);
        setRole(userRole);
        setToken(data.token);
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", userRole);
        localStorage.setItem("userId", data[userRole]._id);
        return { success: true, message: data.message };
      }
    } catch (error) {
      console.error("[Auth] Login failed:", error.message);
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  // ---- Logout ----
  const logout = async () => {
    try {
      console.debug("[Auth] Logging out...");
      if (role) await axios.post(`${API_URL}/${role}s/logout-${role}`);
    } catch (error) {
      console.warn("[Auth] Logout API failed:", error.message);
    } finally {
      setUser(null);
      setToken(null);
      setRole(null);
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      delete axios.defaults.headers.common["Authorization"];
      console.info("[Auth] Cleared session successfully");
    }
  };

  // ---- Update Profile ----
  const updateProfile = async (updates) => {
    try {
      if (!role) throw new Error("User role missing");
      console.debug("[Auth] Updating profile for role:", role);

      const { data } = await axios.put(
        `${API_URL}/${role}s/profile-${role}`,
        updates
      );

      if (data.success) {
        console.info("[Auth] Profile update successful");
        setUser(data[role]);
        return { success: true, message: data.message };
      }
    } catch (error) {
      console.error("[Auth] Profile update failed:", error.message);
      return {
        success: false,
        message: error.response?.data?.message || "Update failed",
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