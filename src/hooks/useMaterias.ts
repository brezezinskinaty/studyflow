import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { observarMaterias } from '../services/firebase/materiaService';
import { Materia } from '../models/Materia';

export function useMaterias() {
  const { user } = useAuth();
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (!user) return;
    setCarregando(true);
    setErro('');

    const cancelar = observarMaterias(
      user.uid,
      (lista) => {
        setMaterias(lista);
        setCarregando(false);
      },
      () => {
        setErro('Não foi possível carregar suas matérias. Verifique sua conexão.');
        setCarregando(false);
      }
    );
    return cancelar; // evita vazamento de memória
  }, [user, tentativa]);

  return { materias, carregando, erro, recarregar: () => setTentativa((t) => t + 1) };
}
