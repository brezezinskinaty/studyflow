import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import TarefasDaMateria from '../components/TarefasDaMateria';
import ImagePickerButton from '../components/ImagePickerButton';
import LoadingState from '../components/feedback/LoadingState';
import { colors } from '../constants/colors';
import { useAuth } from '../contexts/AuthContext';
import {
  atualizarMateria,
  buscarMateria,
  criarMateria,
  excluirMateria,
} from '../services/firebase/materiaService';

const CORES = ['#4F46E5', '#16A34A', '#DC2626', '#EA580C', '#0891B2', '#9333EA'];

export default function MateriaFormScreen({ id }: { id?: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const editando = !!id;

  const [nome, setNome] = useState('');
  const [professor, setProfessor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [cor, setCor] = useState(CORES[0]);
  const [fotoUri, setFotoUri] = useState<string | undefined>(undefined);
  const [erroNome, setErroNome] = useState('');
  const [erroGeral, setErroGeral] = useState('');
  const [carregando, setCarregando] = useState(editando);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!id) return;
    buscarMateria(id)
      .then((m) => {
        if (!m) {
          setErroGeral('Matéria não encontrada.');
          return;
        }
        setNome(m.nome);
        setProfessor(m.professor);
        setDescricao(m.descricao);
        setCor(m.cor);
        setFotoUri(m.fotoUri);
      })
      .catch(() => setErroGeral('Não foi possível carregar a matéria.'))
      .finally(() => setCarregando(false));
  }, [id]);

  async function handleSalvar() {
    setErroGeral('');
    if (nome.trim().length < 2) {
      setErroNome('Informe o nome da matéria.');
      return;
    }
    setErroNome('');
    if (!user) return;

    const dados = {
      nome: nome.trim(),
      professor: professor.trim(),
      descricao: descricao.trim(),
      cor,
      fotoUri: fotoUri ?? '',
    };
    try {
      setSalvando(true);
      if (id) await atualizarMateria(id, dados);
      else await criarMateria(user.uid, dados);
      router.back();
    } catch {
      setErroGeral('Não foi possível salvar. Verifique sua conexão.');
    } finally {
      setSalvando(false);
    }
  }

  function handleExcluir() {
    if (!id) return;
    Alert.alert('Excluir matéria', 'Tem certeza? Essa ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirMateria(id);
            router.back();
          } catch {
            setErroGeral('Não foi possível excluir.');
          }
        },
      },
    ]);
  }

  if (carregando) return <LoadingState />;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView contentInsetAdjustmentBehavior="automatic" automaticallyAdjustKeyboardInsets contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Input
        label="Nome da matéria"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="sentences"
        erro={erroNome}
      />
      <Input label="Professor (opcional)" value={professor} onChangeText={setProfessor} autoCapitalize="words" />
      <Input
        label="Descrição (opcional)"
        value={descricao}
        onChangeText={setDescricao}
        autoCapitalize="sentences"
        multiline
      />

      <Text style={styles.label}>Cor</Text>
      <View style={styles.cores}>
        {CORES.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCor(c)}
            style={[styles.bolinha, { backgroundColor: c }, cor === c && styles.selecionada]}
          />
        ))}
      </View>

      <ImagePickerButton uri={fotoUri || undefined} onChange={setFotoUri} />

      {erroGeral ? <Text style={styles.erro}>{erroGeral}</Text> : null}

      <Button titulo={editando ? 'Salvar alterações' : 'Criar matéria'} onPress={handleSalvar} carregando={salvando} />
      {editando ? <Button titulo="Excluir matéria" variante="texto" onPress={handleExcluir} /> : null}
      {id ? <TarefasDaMateria materiaId={id} /> : null}
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  cores: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  bolinha: { width: 36, height: 36, borderRadius: 18 },
  selecionada: { borderWidth: 3, borderColor: colors.text },
  erro: { color: colors.error, textAlign: 'center', marginBottom: 8 },
});



