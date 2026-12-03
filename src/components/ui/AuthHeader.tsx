import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

type Props = { titulo: string; subtitulo: string };

export default function AuthHeader({ titulo, subtitulo }: Props) {
  return (
    <View style={styles.box}>
      <View style={styles.logo}>
        <Ionicons name="school" size={40} color={colors.white} />
      </View>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.subtitulo}>{subtitulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', marginBottom: 28 },
  logo: {
    width: 84,
    height: 84,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  titulo: { fontSize: 28, fontWeight: '800', color: colors.text },
  subtitulo: { fontSize: 15, color: colors.muted, marginTop: 4, textAlign: 'center' },
});
