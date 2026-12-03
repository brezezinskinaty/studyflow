import { useState } from 'react';
import { Text, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, View } from 'react-native';
import { useRouter } from 'expo-router';
import AuthHeader from '../../components/ui/AuthHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { colors } from '../../constants/colors';
import { recuperarSenha } from '../../services/firebase/authService';
import { emailValido } from '../../utils/validators';
import { traduzirErro } from '../../utils/errorMessages';

export default function RecuperarSenhaScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleEnviar() {
    setErro('');
    setSucesso('');
    if (!emailValido(email)) {
      setErro('Informe um e-mail válido.');
      return;
    }
    try {
      setCarregando(true);
      await recuperarSenha(email.trim());
      setSucesso('Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.');
    } catch (e) {
      setErro(traduzirErro(e));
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
        <AuthHeader titulo="Recuperar senha" subtitulo="Enviaremos um link para o seu e-mail" />

        <Card style={styles.card}>
          <Input
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="voce@exemplo.com"
            erro={erro}
          />
          {sucesso ? <Text style={styles.sucesso}>{sucesso}</Text> : null}

          <Button titulo="Enviar link" onPress={handleEnviar} carregando={carregando} />
        </Card>

        <View style={styles.rodape}>
          <Button titulo="Voltar ao login" variante="texto" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  card: { padding: 20 },
  sucesso: { color: colors.success, marginBottom: 6 },
  rodape: { alignItems: 'center', marginTop: 20 },
});
