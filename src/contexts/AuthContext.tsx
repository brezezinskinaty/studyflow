import { onAuthStateChanged, User } from 'firebase/auth';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { auth } from '../services/firebase/config';

type AuthContextType = { user: User | null; carregando: boolean };

const AuthContext = createContext<AuthContextType>({ user: null, carregando: true });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (u) => {
      setUser(u && u.emailVerified ? u : null);
      setCarregando(false);
    });
    return cancelar;
  }, []);

  return (
    <AuthContext.Provider value={{ user, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);