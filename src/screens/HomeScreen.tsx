import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import GraficoSemanal from '../components/GraficoSemanal';
import LoadingState from '../components/feedback/LoadingState';
import ErrorState from '../components/feedback/ErrorState';
import EmptyState from '../components/feedback/EmptyState';
import { colors } from '../constants/colors';
import { useAuth } from '../contexts/AuthContext';
import { useMaterias } from '../hooks/useMaterias';
import { useSessoes } from '../hooks/useSessoes';
import { useTarefas } from '../hooks/useTarefas';
import { formatarData, formatarDuracao } from '../utils/formatters';

function inicioDoDia(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function saudacao(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const mat = useMaterias();
  const ses = useSessoes();
  const tar = useTarefas();

  if (mat.carregando || ses.carregando) return <LoadingState texto="Carregando seu resumo..." />;
  if (mat.erro) return <ErrorState mensagem={mat.erro} onTentar={mat.recarregar} />;
  if (ses.erro) return <ErrorState mensagem={ses.erro} />;

  const hoje = inicioDoDia();
  const segundosHoje = ses.sessoes
    .filter((s) => (s.criadoEm?.toMillis?.() ?? Date.now()) >= hoje)
    .reduce((soma, s) => soma + s.duracaoSegundos, 0);

  const primeiroNome = (user?.displayName ?? 'estudante').split(' ')[0];

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Text style={styles.ola}>{saudacao()}, {primeiroNome}! 👋</Text>
      <Text style={styles.sub}>Vamos manter o foco hoje.</Text>

      <View style={styles.destaque}>
        <Ionicons name="flame" size={30} color={colors.white} />
        <Text style={styles.destaqueValor}>{formatarDuracao(segundosHoje)}</Text>
        <Text style={styles.destaqueTexto}>estudados hoje</Text>
      </View>

      <View style={styles.linha}>
        <Info icone="book" titulo="Matérias" valor={String(mat.materias.length)} />
        <Info icone="checkmark-done" titulo="Sessões" valor={String(ses.sessoes.length)} />
        <Info icone="time" titulo="Total" valor={formatarDuracao(ses.totalSegundos)} />
        <Info icone="list" titulo="Pendentes" valor={String(tar.pendentes)} />
      </View>

      <GraficoSemanal sessoes={ses.sessoes} />

      <Button titulo="Iniciar sessão de estudo" onPress={() => router.push('/timer')} />
      <Button titulo="Nova matéria" variante="texto" onPress={() => router.push('/materia/nova')} />

      <Text style={styles.secao}>Últimas sessões</Text>
      {ses.sessoes.length === 0 ? (
        <View style={{ height: 120 }}>
          <EmptyState titulo="Nenhuma sessão ainda" descricao="Use o Timer para registrar seu primeiro estudo." />
        </View>
      ) : (
        ses.sessoes.slice(0, 3).map((s) => (
          <Card key={s.id} style={styles.sessao}>
            <View style={styles.sessaoIcone}>
              <Ionicons name="timer-outline" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sessaoNome}>{s.materiaNome}</Text>
              <Text style={styles.sessaoInfo}>
                {formatarDuracao(s.duracaoSegundos)} · {formatarData(s.criadoEm)}
              </Text>
            </View>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

function Info({ icone, titulo, valor }: { icone: any; titulo: string; valor: string }) {
  return (
    <Card style={styles.info}>
      <Ionicons name={icone} size={20} color={colors.primary} />
      <Text style={styles.valor}>{valor}</Text>
      <Text style={styles.tituloInfo}>{titulo}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  ola: { fontSize: 24, fontWeight: '800', color: colors.text },
  sub: { color: colors.muted, marginBottom: 20 },
  destaque: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  destaqueValor: { fontSize: 40, fontWeight: '800', color: colors.white, marginTop: 4 },
  destaqueTexto: { color: colors.white, opacity: 0.9 },
  linha: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  info: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  valor: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 6 },
  tituloInfo: { color: colors.muted, marginTop: 2, fontSize: 12 },
  secao: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 24, marginBottom: 12 },
  sessao: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  sessaoIcone: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  sessaoNome: { fontWeight: '700', color: colors.text },
  sessaoInfo: { color: colors.muted, marginTop: 2, fontSize: 13 },
});


