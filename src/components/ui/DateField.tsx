import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';
import { dataParaTexto, textoParaBR } from '../../utils/formatters';

type Props = { valor: string; onChange: (texto: string) => void };

export default function DateField({ valor, onChange }: Props) {
  const [aberto, setAberto] = useState(false);

  const dataAtual = valor ? new Date(valor + 'T12:00:00') : new Date();

  function aoMudar(evento: DateTimePickerEvent, nova?: Date) {
    if (Platform.OS === 'android') setAberto(false);
    if (evento.type === 'set' && nova) onChange(dataParaTexto(nova));
  }

  return (
    <View style={{ marginBottom: 10 }}>
      <Pressable onPress={() => setAberto((a) => !a)} style={styles.campo}>
        <Ionicons name="calendar-outline" size={20} color={colors.primary} />
        <Text style={[styles.texto, !valor && { color: colors.muted }]}>
          {valor ? textoParaBR(valor) : 'Prazo (opcional)'}
        </Text>
        {valor ? (
          <Pressable onPress={() => onChange('')} hitSlop={8}>
            <Ionicons name="close-circle" size={20} color={colors.muted} />
          </Pressable>
        ) : null}
      </Pressable>

      {aberto ? (
        <DateTimePicker
          value={dataAtual}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          minimumDate={new Date()}
          locale="pt-BR"
          onChange={aoMudar}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  campo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  texto: { flex: 1, fontSize: 15, color: colors.text },
});
