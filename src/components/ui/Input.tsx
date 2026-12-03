import { View, Text, TextInput, TextInputProps, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

type Props = TextInputProps & { label: string; erro?: string };

export default function Input({ label, erro, style, ...rest }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, erro ? styles.inputErro : null, style]}
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        {...rest}
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: 6 },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.white,
  },
  inputErro: { borderColor: colors.error },
  erro: { color: colors.error, fontSize: 13, marginTop: 4 },
});
