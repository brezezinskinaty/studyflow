import { useState } from 'react';
import { Text, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, Alert, View } from 'react-native';
import { useRouter } from 'expo-router';
import AuthHeader from '../../components/ui/AuthHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { colors } from '../../constants/colors';
import { cadastrar } from '../../services/firebase/authService';
import { nomeValido, emailValido, senhaValida } from '../../utils/validators';
import { traduzirErro } from '../../utils/errorMessages';

export default function CadastroScreen() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleCadastrar() {
    const novos: Record<string, string> = {};
    if (!nomeValido(nome)) novos.nome = 'Informe seu nome.';
    if (!emailValido(email)) novos.email = 'Informe um e-mail válido.';
    if (!senhaValida(senha)) novos.senha = 'A senha deve ter pelo menos 6 caracteres.';
    if (confirmar !== senha) novos.confirmar = 'As senhas não coincidem.';
    setErros(novos);
    setErroGeral('');
    if (Object.keys(novos).length > 0) return;

    try {
      setCarregando(true);
      await cadastrar(nome.trim(), email.trim(), senha);
      Alert.alert(
        'Conta criada!',
        'Enviamos um link de verificação para o seu e-mail. Confirme-o (veja também o spam) e depois faça login.',
        [{ text: 'OK', onPress: () => router.replace('/login') }]
      );
    } catch (e) {
      setErroGeral(traduzirErro(e));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AuthHeader titulo="Criar conta" subtitulo="Leva menos de um minuto" />

        <Card style={styles.card}>
          <Input label="Nome" value={nome} onChangeText={setNome} autoCapitalize="words" placeholder="Seu nome" erro={erros.nome} />
          <Input
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="voce@exemplo.com"
            erro={erros.email}
          />
          <Input label="Senha" value={senha} onChangeText={setSenha} secureTextEntry placeholder="Mínimo 6 caracteres" erro={erros.senha} />
          <Input
            label="Confirmar senha"
            value={confirmar}
            onChangeText={setConfirmar}
            secureTextEntry
            placeholder="Repita a senha"
            erro={erros.confirmar}
          />

          {erroGeral ? <Text style={styles.erroGeral}>{erroGeral}</Text> : null}

          <Button titulo="Cadastrar" onPress={handleCadastrar} carregando={carregando} />
        </Card>

        <View style={styles.rodape}>
          <Text style={styles.rodapeTexto}>Já tem uma conta?</Text>
          <Button titulo="Entrar" variante="texto" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  card: { padding: 20 },
  erroGeral: { color: colors.error, marginBottom: 6, textAlign: 'center' },
  rodape: { alignItems: 'center', marginTop: 20 },
  rodapeTexto: { color: colors.muted },
});
