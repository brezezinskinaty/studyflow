const mensagens: Record<string, string> = {
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/user-not-found': 'Nenhuma conta encontrada com esse e-mail.',
  'auth/wrong-password': 'E-mail ou senha incorretos.',
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/weak-password': 'A senha deve ter pelo menos 6 caracteres.',
  'auth/network-request-failed': 'Sem conexão. Verifique sua internet e tente de novo.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente novamente.',
};

export function traduzirErro(e: any): string {
  if (e?.message === 'EMAIL_NAO_VERIFICADO') {
    return 'Seu e-mail ainda não foi verificado. Abra o link que enviamos para você (veja também o spam).';
  }
  return mensagens[e?.code] ?? 'Ocorreu um erro inesperado. Tente novamente.';
}