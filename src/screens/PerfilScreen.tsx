import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../components/ui/Button';
import { colors } from '../constants/colors';
import { useAuth } from '../contexts/AuthContext';
import { useMaterias } from '../hooks/useMaterias';
import { useSessoes } from '../hooks/useSessoes';
import { sair } from '../services/firebase/authService';
import { formatarDuracao } from '../utils/formatters';

export default function PerfilScreen() {
  const { user } = useAuth();
  const { materias } = useMaterias();
  const { sessoes, totalSegundos } = useSessoes();

  function confirmarSaida() {
    Alert.alert('Sair', 'Deseja encerrar sua sessão?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => sair() },
    ]);
  }

  const inicial = (user?.displayName ?? '?').charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.inicial}>{inicial}</Text>
      </View>
      <Text style={styles.nome}>{user?.displayName ?? 'Estudante'}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.linha}>
        <Info titulo="Matérias" valor={String(materias.length)} />
        <Info titulo="Sessões" valor={String(sessoes.length)} />
        <Info titulo="Estudado" valor={formatarDuracao(totalSegundos)} />
      </View>

      <Button titulo="Sair da conta" onPress={confirmarSaida} />
    </View>
  );
}

function Info({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <View style={styles.info}>
      <Text style={styles.valor}>{valor}</Text>
      <Text style={styles.tituloInfo}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background, justifyContent: 'center' },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.primary, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  inicial: { color: colors.white, fontSize: 36, fontWeight: '800' },
  nome: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'center', marginTop: 12 },
  email: { color: colors.muted, textAlign: 'center', marginBottom: 24 },
  linha: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  info: { flex: 1, backgroundColor: colors.white, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  valor: { fontSize: 18, fontWeight: '800', color: colors.primary },
  tituloInfo: { color: colors.muted, marginTop: 2 },
});
