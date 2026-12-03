import { ActivityIndicator, Text, View, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default function LoadingState({ texto = 'Carregando...' }: { texto?: string }) {
  return (
    <View style={styles.box}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  texto: { marginTop: 12, color: colors.muted },
});
