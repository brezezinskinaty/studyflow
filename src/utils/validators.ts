export const nomeValido = (nome: string) => nome.trim().length >= 2;

export const emailValido = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const senhaValida = (senha: string) => senha.length >= 6;