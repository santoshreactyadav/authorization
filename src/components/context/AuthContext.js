import { createContext, useEffect, useState } from "react";
import axios from "../../axios";
import { useContext } from "react";
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const initAuth = async () => {
      if (token) {
        try {
          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          await fetchProfile(token);
        } catch (err) {
          console.error("Auth init failed:", err);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const fetchProfile = async (token) => {
    try {
      const response = await axios.get("auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProfile(response.data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };
  const login = async (credentials) => {
    try {
      setLoading(true);
      const response = await axios.post("auth/login", credentials);
      const { access_token, refresh_token } = response.data;

      localStorage.setItem("token", access_token);
      localStorage.setItem("refresh", refresh_token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;
      await fetchProfile(access_token);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    delete axios.defaults.headers.common["Authorization"];
    setProfile(null);
  };
  return (
    <AuthContext.Provider value={{ login, error, loading, profile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
export const useAuth = () => useContext(AuthContext);
