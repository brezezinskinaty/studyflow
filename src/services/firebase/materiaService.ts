import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './config';
import { Materia, MateriaInput } from '../../models/Materia';

const colecao = collection(db, 'materias');

export function criarMateria(userId: string, dados: MateriaInput) {
  return addDoc(colecao, { ...dados, userId, criadoEm: serverTimestamp() });
}

export function atualizarMateria(id: string, dados: MateriaInput) {
  return updateDoc(doc(db, 'materias', id), { ...dados });
}

export function excluirMateria(id: string) {
  return deleteDoc(doc(db, 'materias', id));
}

export async function buscarMateria(id: string): Promise<Materia | null> {
  const snap = await getDoc(doc(db, 'materias', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<Materia, 'id'>) };
}

// Escuta em tempo real as matérias do usuário. Retorna a função para cancelar.
export function observarMaterias(
  userId: string,
  onData: (lista: Materia[]) => void,
  onError: (e: Error) => void
) {
  const q = query(colecao, where('userId', '==', userId));
  return onSnapshot(
    q,
    (snap) => {
      const lista = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Materia, 'id'>) }));
      lista.sort((a, b) => a.nome.localeCompare(b.nome));
      onData(lista);
    },
    onError
  );
}
