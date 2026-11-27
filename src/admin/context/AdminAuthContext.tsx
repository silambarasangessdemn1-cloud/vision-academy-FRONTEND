import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';

export interface AdminUser {
  username: string;
  role: 'admin';
}

interface AdminAuthContextType {
  admin: AdminUser | null;
  adminToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (usernameOrPhone: string, passwordOrPin: string) => Promise<{success: boolean; message?: string}>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const ADMIN_TOKEN_KEY = 'va_admin_token';
const ADMIN_USER_KEY = 'va_admin_user';

export function AdminAuthProvider({children}: {children: ReactNode}) {
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    return localStorage.getItem(ADMIN_TOKEN_KEY);
  });

  const [admin, setAdmin] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem(ADMIN_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(true);

  // Validate admin token against backend on mount
  useEffect(() => {
    async function verifyAdminSession() {
      if (!adminToken) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/admin/me', {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          if (data.admin) {
            setAdmin(data.admin);
            localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
          }
        } else {
          // Admin token invalid or expired
          setAdmin(null);
          setAdminToken(null);
          localStorage.removeItem(ADMIN_TOKEN_KEY);
          localStorage.removeItem(ADMIN_USER_KEY);
        }
      } catch (err) {
        console.warn('[Admin Auth] Session check notice:', err);
      } finally {
        setIsLoading(false);
      }
    }

    verifyAdminSession();
  }, [adminToken]);

  const login = async (usernameOrPhone: string, passwordOrPin: string) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          username: usernameOrPhone,
          password: passwordOrPin,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        return {
          success: false,
          message: data.message || 'Invalid administrator credentials.',
        };
      }

      setAdminToken(data.token);
      setAdmin(data.admin);
      localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));

      return {success: true};
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Error connecting to administrative server.',
      };
    }
  };

  const logout = () => {
    try {
      if (adminToken) {
        fetch('/api/admin/logout', {
          method: 'POST',
          headers: {Authorization: `Bearer ${adminToken}`},
        }).catch(() => {});
      }
    } finally {
      setAdmin(null);
      setAdminToken(null);
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        adminToken,
        isAuthenticated: Boolean(adminToken && admin),
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
