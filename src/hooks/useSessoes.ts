import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { observarSessoes } from '../services/firebase/sessaoService';
import { SessaoEstudo } from '../models/SessaoEstudo';

export function useSessoes() {
  const { user } = useAuth();
  const [sessoes, setSessoes] = useState<SessaoEstudo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!user) return;
    setCarregando(true);
    setErro('');
    const cancelar = observarSessoes(
      user.uid,
      (lista) => {
        setSessoes(lista);
        setCarregando(false);
      },
      () => {
        setErro('Não foi possível carregar suas sessões.');
        setCarregando(false);
      }
    );
    return cancelar;
  }, [user]);

  const totalSegundos = sessoes.reduce((soma, s) => soma + s.duracaoSegundos, 0);

  return { sessoes, carregando, erro, totalSegundos };
}
