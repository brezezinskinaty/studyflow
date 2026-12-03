import { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Button from '../components/ui/Button';
import EmptyState from '../components/feedback/EmptyState';
import { colors } from '../constants/colors';
import { useAuth } from '../contexts/AuthContext';
import { useMaterias } from '../hooks/useMaterias';
import { useSessoes } from '../hooks/useSessoes';
import { registrarSessao } from '../services/firebase/sessaoService';
import { formatarData, formatarDuracao, formatarRelogio } from '../utils/formatters';

const DURACOES = [
  { rotulo: '1 min (teste)', minutos: 1 },
  { rotulo: '15 min', minutos: 15 },
  { rotulo: '25 min', minutos: 25 },
  { rotulo: '50 min', minutos: 50 },
];

export default function TimerScreen() {
  const { user } = useAuth();
  const { materias } = useMaterias();
  const { sessoes } = useSessoes();

  const [minutos, setMinutos] = useState(25);
  const [materiaId, setMateriaId] = useState('');
  const [restante, setRestante] = useState(25 * 60);
  const [rodando, setRodando] = useState(false);
  const [iniciou, setIniciou] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const fimRef = useRef(0);

  const materiaSel = materias.find((m) => m.id === materiaId);

  async function salvar(segundos: number) {
    if (!user || segundos < 1) return;
    try {
      setSalvando(true);
      await registrarSessao(user.uid, {
        materiaId: materiaSel?.id ?? '',
        materiaNome: materiaSel?.nome ?? 'Geral',
        duracaoSegundos: segundos,
      });
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a sessão. Verifique sua conexão.');
    } finally {
      setSalvando(false);
    }
  }

  function zerar(novosMinutos = minutos) {
    setRodando(false);
    setIniciou(false);
    setRestante(novosMinutos * 60);
  }

  useEffect(() => {
    if (!rodando) return;
    const id = setInterval(() => {
      const r = Math.max(0, Math.round((fimRef.current - Date.now()) / 1000));
      setRestante(r);
      if (r <= 0) {
        clearInterval(id);
        setRodando(false);
        setIniciou(false);
        salvar(minutos * 60).then(() => {
          Alert.alert('Sessão concluída!', 'Bom trabalho. Sua sessão foi registrada.');
          setRestante(minutos * 60);
        });
      }
    }, 500);
    return () => clearInterval(id); // evita vazamento de memória
  }, [rodando]);

  function iniciarOuRetomar() {
    fimRef.current = Date.now() + restante * 1000;
    setIniciou(true);
    setRodando(true);
  }

  function pausar() {
    setRodando(false);
  }

  async function concluirAgora() {
    const estudado = minutos * 60 - restante;
    setRodando(false);
    if (estudado < 5) {
      zerar();
      return;
    }
    await salvar(estudado);
    zerar();
  }

  function escolherDuracao(m: number) {
    if (iniciou) return;
    setMinutos(m);
    setRestante(m * 60);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Matéria</Text>
      <View style={styles.chips}>
        <Chip texto="Geral" ativo={materiaId === ''} onPress={() => !iniciou && setMateriaId('')} />
        {materias.map((m) => (
          <Chip key={m.id} texto={m.nome} ativo={materiaId === m.id} onPress={() => !iniciou && setMateriaId(m.id)} />
        ))}
      </View>

      <Text style={styles.label}>Duração</Text>
      <View style={styles.chips}>
        {DURACOES.map((d) => (
          <Chip key={d.minutos} texto={d.rotulo} ativo={minutos === d.minutos} onPress={() => escolherDuracao(d.minutos)} />
        ))}
      </View>

      <Text style={styles.relogio}>{formatarRelogio(restante)}</Text>

      {rodando ? (
        <Button titulo="Pausar" onPress={pausar} />
      ) : (
        <Button titulo={iniciou ? 'Retomar' : 'Iniciar'} onPress={iniciarOuRetomar} />
      )}
      {iniciou ? <Button titulo="Concluir agora" variante="texto" onPress={concluirAgora} carregando={salvando} /> : null}

      <Text style={[styles.label, { marginTop: 20 }]}>Últimas sessões</Text>
      <FlatList
        data={sessoes.slice(0, 5)}
        keyExtractor={(s) => s.id}
        ListEmptyComponent={<EmptyState titulo="Nenhuma sessão ainda" descricao="Inicie o timer para registrar seu estudo." />}
        renderItem={({ item }) => (
          <View style={styles.sessao}>
            <Text style={styles.sessaoNome}>{item.materiaNome}</Text>
            <Text style={styles.sessaoInfo}>
              {formatarDuracao(item.duracaoSegundos)} · {formatarData(item.criadoEm)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

function Chip({ texto, ativo, onPress }: { texto: string; ativo: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, ativo && styles.chipAtivo]}>
      <Text style={[styles.chipTexto, ativo && { color: colors.white }]}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white },
  chipAtivo: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipTexto: { color: colors.text },
  relogio: { fontSize: 64, fontWeight: '800', color: colors.primary, textAlign: 'center', marginVertical: 12 },
  sessao: { backgroundColor: colors.white, borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: colors.border },
  sessaoNome: { fontWeight: '700', color: colors.text },
  sessaoInfo: { color: colors.muted, marginTop: 2 },
});
