import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { observarTarefas } from '../services/firebase/tarefaService';
import { Tarefa } from '../models/Tarefa';

export function useTarefas(materiaId?: string) {
  const { user } = useAuth();
  const [todas, setTodas] = useState<Tarefa[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!user) return;
    setCarregando(true);
    setErro('');
    const cancelar = observarTarefas(
      user.uid,
      (lista) => {
        setTodas(lista);
        setCarregando(false);
      },
      () => {
        setErro('Não foi possível carregar as tarefas.');
        setCarregando(false);
      }
    );
    return cancelar;
  }, [user]);

  const tarefas = materiaId ? todas.filter((t) => t.materiaId === materiaId) : todas;
  const pendentes = todas.filter((t) => !t.concluida).length;

  return { tarefas, carregando, erro, pendentes };
}
