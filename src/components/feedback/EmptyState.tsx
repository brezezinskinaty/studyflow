import { Text, View, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

type Props = { titulo: string; descricao?: string };

export default function EmptyState({ titulo, descricao }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>{titulo}</Text>
      {descricao ? <Text style={styles.texto}>{descricao}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  titulo: { fontSize: 18, fontWeight: '700', color: colors.text, textAlign: 'center' },
  texto: { color: colors.muted, textAlign: 'center', marginTop: 8 },
});
