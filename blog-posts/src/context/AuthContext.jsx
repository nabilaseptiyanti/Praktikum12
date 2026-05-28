import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(
    localStorage.getItem('token')
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const checkAuth = async () => {

      const savedToken = localStorage.getItem('token');

      const savedUser = localStorage.getItem('user');

      if (savedToken && savedUser) {

        setToken(savedToken);

        setUser(JSON.parse(savedUser));
      }

      setLoading(false);
    };

    checkAuth();

  }, []);

  const login = async (email, password) => {

    try {

      if (email === 'admin@gmail.com' && password === '123456') {

        const fakeUser = {
          name: 'Admin',
          email: email,
        };

        localStorage.setItem('token', 'token123');

        localStorage.setItem(
          'user',
          JSON.stringify(fakeUser)
        );

        setToken('token123');

        setUser(fakeUser);

        return { success: true };

      } else {

        return {
          success: false,
          message: 'Email atau password salah'
        };

      }

    } catch (error) {

      return {
        success: false,
        message: 'Login gagal'
      };

    }

  };

  const logout = () => {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

    setToken(null);

    setUser(null);

  };

  const value = {

    user,
    token,
    loading,

    isAuthenticated: !!token,

    login,
    logout,

  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );

};

export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth harus digunakan di dalam AuthProvider'
    );
  }

  return context;

};