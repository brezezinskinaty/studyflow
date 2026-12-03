import { addDoc, collection, onSnapshot, query, serverTimestamp, where } from 'firebase/firestore';
import { db } from './config';
import { SessaoEstudo } from '../../models/SessaoEstudo';

const colecao = collection(db, 'sessoes');

export function registrarSessao(
  userId: string,
  dados: { materiaId: string; materiaNome: string; duracaoSegundos: number }
) {
  return addDoc(colecao, { ...dados, userId, criadoEm: serverTimestamp() });
}

export function observarSessoes(
  userId: string,
  onData: (lista: SessaoEstudo[]) => void,
  onError: (e: Error) => void
) {
  const q = query(colecao, where('userId', '==', userId));
  return onSnapshot(
    q,
    (snap) => {
      const lista = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SessaoEstudo, 'id'>) }));
      lista.sort((a, b) => (b.criadoEm?.toMillis?.() ?? Date.now()) - (a.criadoEm?.toMillis?.() ?? Date.now()));
      onData(lista);
    },
    onError
  );
}
