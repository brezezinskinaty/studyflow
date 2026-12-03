import { Text, View, StyleSheet } from 'react-native';
import Button from '../ui/Button';
import { colors } from '../../constants/colors';

type Props = { mensagem: string; onTentar?: () => void };

export default function ErrorState({ mensagem, onTentar }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>Algo deu errado</Text>
      <Text style={styles.texto}>{mensagem}</Text>
      {onTentar ? <Button titulo="Tentar novamente" onPress={onTentar} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 20, fontWeight: '800', color: colors.error, textAlign: 'center' },
  texto: { color: colors.muted, textAlign: 'center', marginVertical: 12 },
});
