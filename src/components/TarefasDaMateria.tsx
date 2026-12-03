import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './ui/Card';
import Button from './ui/Button';
import DateField from './ui/DateField';
import { colors } from '../constants/colors';
import { useAuth } from '../contexts/AuthContext';
import { useTarefas } from '../hooks/useTarefas';
import { textoParaBR } from '../utils/formatters';
import { alternarTarefa, criarTarefa, excluirTarefa } from '../services/firebase/tarefaService';

export default function TarefasDaMateria({ materiaId }: { materiaId: string }) {
  const { user } = useAuth();
  const { tarefas, carregando, erro } = useTarefas(materiaId);
  const [titulo, setTitulo] = useState('');
  const [prazo, setPrazo] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function adicionar() {
    if (!user || titulo.trim().length < 2) {
      Alert.alert('Atenção', 'Informe o título da tarefa.');
      return;
    }
    try {
      setSalvando(true);
      await criarTarefa(user.uid, materiaId, titulo.trim(), prazo.trim());
      setTitulo('');
      setPrazo('');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a tarefa.');
    } finally {
      setSalvando(false);
    }
  }

  function confirmarExclusao(id: string) {
    Alert.alert('Excluir tarefa', 'Deseja excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => excluirTarefa(id) },
    ]);
  }

  return (
    <View style={{ marginTop: 24 }}>
      <Text style={styles.secao}>Tarefas</Text>

      <Card style={{ marginBottom: 12 }}>
        <TextInput
          style={styles.input}
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Nova tarefa (ex.: Resolver lista 3)"
          placeholderTextColor={colors.muted}
        />
        <DateField valor={prazo} onChange={setPrazo} />
        <Button titulo="Adicionar tarefa" onPress={adicionar} carregando={salvando} />
      </Card>

      {carregando ? <Text style={styles.aviso}>Carregando tarefas...</Text> : null}
      {erro ? <Text style={[styles.aviso, { color: colors.error }]}>{erro}</Text> : null}
      {!carregando && !erro && tarefas.length === 0 ? (
        <Text style={styles.aviso}>Nenhuma tarefa nesta matéria ainda.</Text>
      ) : null}

      {tarefas.map((t) => (
        <Card key={t.id} style={styles.item}>
          <Pressable onPress={() => alternarTarefa(t.id, !t.concluida)} hitSlop={8}>
            <Ionicons
              name={t.concluida ? 'checkmark-circle' : 'ellipse-outline'}
              size={26}
              color={t.concluida ? colors.success : colors.muted}
            />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={[styles.titulo, t.concluida && styles.feita]}>{t.titulo}</Text>
            {t.prazo ? <Text style={styles.prazo}>Prazo: {textoParaBR(t.prazo)}</Text> : null}
          </View>
          <Pressable onPress={() => confirmarExclusao(t.id)} hitSlop={8}>
            <Ionicons name="trash-outline" size={20} color={colors.error} />
          </Pressable>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  secao: { fontSize: 17, fontWeight: '800', color: colors.text, marginBottom: 10 },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: colors.text,
    marginBottom: 10,
  },
  aviso: { color: colors.muted, textAlign: 'center', marginVertical: 10 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  titulo: { fontWeight: '600', color: colors.text, fontSize: 15 },
  feita: { textDecorationLine: 'line-through', color: colors.muted },
  prazo: { color: colors.muted, fontSize: 12, marginTop: 2 },
});

