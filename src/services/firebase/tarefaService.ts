import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './config';
import { Tarefa } from '../../models/Tarefa';

const colecao = collection(db, 'tarefas');

export function criarTarefa(userId: string, materiaId: string, titulo: string, prazo: string) {
  return addDoc(colecao, { userId, materiaId, titulo, prazo, concluida: false, criadoEm: serverTimestamp() });
}

export function alternarTarefa(id: string, concluida: boolean) {
  return updateDoc(doc(db, 'tarefas', id), { concluida });
}

export function excluirTarefa(id: string) {
  return deleteDoc(doc(db, 'tarefas', id));
}

export function observarTarefas(
  userId: string,
  onData: (lista: Tarefa[]) => void,
  onError: (e: Error) => void
) {
  const q = query(colecao, where('userId', '==', userId));
  return onSnapshot(
    q,
    (snap) => {
      const lista = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Tarefa, 'id'>) }));
      lista.sort((a, b) => Number(a.concluida) - Number(b.concluida) || a.titulo.localeCompare(b.titulo));
      onData(lista);
    },
    onError
  );
}
