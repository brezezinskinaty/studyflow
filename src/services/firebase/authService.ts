import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from './config';

export async function cadastrar(nome: string, email: string, senha: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, senha);
  await updateProfile(cred.user, { displayName: nome });

  await setDoc(doc(db, 'usuarios', cred.user.uid), {
    nome,
    email,
    criadoEm: serverTimestamp(),
  });

  await sendEmailVerification(cred.user);
  await signOut(auth);
}

export async function entrar(email: string, senha: string) {
  const cred = await signInWithEmailAndPassword(auth, email, senha);
  if (!cred.user.emailVerified) {
    await signOut(auth);
    throw new Error('EMAIL_NAO_VERIFICADO');
  }
  return cred.user;
}

export function recuperarSenha(email: string) {
  return sendPasswordResetEmail(auth, email);
}

export function sair() {
  return signOut(auth);
}