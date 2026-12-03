import { useState } from 'react';
import { Text, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, View } from 'react-native';
import { useRouter } from 'expo-router';
import AuthHeader from '../../components/ui/AuthHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { colors } from '../../constants/colors';
import { entrar } from '../../services/firebase/authService';
import { emailValido, senhaValida } from '../../utils/validators';
import { traduzirErro } from '../../utils/errorMessages';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<{ email?: string; senha?: string }>({});
  const [erroGeral, setErroGeral] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleEntrar() {
    const novosErros: typeof erros = {};
    if (!emailValido(email)) novosErros.email = 'Informe um e-mail válido.';
    if (!senhaValida(senha)) novosErros.senha = 'A senha deve ter pelo menos 6 caracteres.';
    setErros(novosErros);
    setErroGeral('');
    if (Object.keys(novosErros).length > 0) return;

    try {
      setCarregando(true);
      await entrar(email.trim(), senha);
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
        <AuthHeader titulo="StudyFlow" subtitulo="Organize seus estudos e mantenha o foco" />

        <Card style={styles.card}>
          <Input
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="voce@exemplo.com"
            erro={erros.email}
          />
          <Input
            label="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            placeholder="Sua senha"
            erro={erros.senha}
          />

          {erroGeral ? <Text style={styles.erroGeral}>{erroGeral}</Text> : null}

          <Button titulo="Entrar" onPress={handleEntrar} carregando={carregando} />
          <Button
            titulo="Esqueci minha senha"
            variante="texto"
            onPress={() => router.push('/recuperar-senha')}
          />
        </Card>

        <View style={styles.rodape}>
          <Text style={styles.rodapeTexto}>Ainda não tem conta?</Text>
          <Button titulo="Criar conta" variante="texto" onPress={() => router.push('/cadastro')} />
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
