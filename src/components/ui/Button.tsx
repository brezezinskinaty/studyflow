import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

type Props = {
  titulo: string;
  onPress: () => void;
  carregando?: boolean;
  variante?: 'primario' | 'texto';
};

export default function Button({ titulo, onPress, carregando, variante = 'primario' }: Props) {
  const primario = variante === 'primario';
  return (
    <Pressable
      onPress={onPress}
      disabled={carregando}
      style={({ pressed }) => [
        styles.base,
        primario ? styles.primario : styles.texto,
        pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
        carregando && { opacity: 0.7 },
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={primario ? colors.white : colors.primary} />
      ) : (
        <Text style={[styles.titulo, !primario && { color: colors.primary }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 15, borderRadius: 14, alignItems: 'center', marginTop: 8 },
  primario: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  texto: { backgroundColor: 'transparent', paddingVertical: 10 },
  titulo: { color: colors.white, fontSize: 16, fontWeight: '700' },
});
