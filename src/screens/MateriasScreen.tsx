import { FlatList, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useMaterias } from '../hooks/useMaterias';
import MateriaCard from '../components/MateriaCard';
import Button from '../components/ui/Button';
import LoadingState from '../components/feedback/LoadingState';
import ErrorState from '../components/feedback/ErrorState';
import EmptyState from '../components/feedback/EmptyState';
import { colors } from '../constants/colors';

export default function MateriasScreen() {
  const router = useRouter();
  const { materias, carregando, erro, recarregar } = useMaterias();

  if (carregando) return <LoadingState texto="Carregando matérias..." />;
  if (erro) return <ErrorState mensagem={erro} onTentar={recarregar} />;

  return (
    <View style={styles.container}>
      {materias.length === 0 ? (
        <EmptyState
          titulo="Nenhuma matéria ainda"
          descricao="Toque em 'Nova matéria' para cadastrar a primeira."
        />
      ) : (
        <FlatList
          data={materias}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <MateriaCard
              materia={item}
              onPress={() => router.push({ pathname: '/materia/[id]', params: { id: item.id } })}
            />
          )}
        />
      )}
      <Button titulo="Nova matéria" onPress={() => router.push('/materia/nova')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
});
