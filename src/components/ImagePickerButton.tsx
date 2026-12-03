import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import { escolherDaGaleria, tirarFoto } from '../services/imageService';

type Props = { uri?: string; onChange: (uri: string | undefined) => void };

export default function ImagePickerButton({ uri, onChange }: Props) {
  async function executar(acao: () => Promise<string | null>) {
    try {
      const nova = await acao();
      if (nova) onChange(nova);
    } catch (e: any) {
      const msg =
        e?.message === 'PERMISSAO_CAMERA'
          ? 'Permita o acesso à câmera em Ajustes > Expo Go.'
          : e?.message === 'PERMISSAO_GALERIA'
          ? 'Permita o acesso às fotos em Ajustes > Expo Go.'
          : 'Não foi possível obter a imagem.';
      Alert.alert('Atenção', msg);
    }
  }

  return (
    <View style={styles.box}>
      <Text style={styles.label}>Foto (opcional)</Text>
      {uri ? <Image source={{ uri }} style={styles.preview} /> : null}
      <View style={styles.linha}>
        <Pressable onPress={() => executar(tirarFoto)} style={styles.botao}>
          <Text style={styles.botaoTexto}>Câmera</Text>
        </Pressable>
        <Pressable onPress={() => executar(escolherDaGaleria)} style={styles.botao}>
          <Text style={styles.botaoTexto}>Galeria</Text>
        </Pressable>
      </View>
      {uri ? (
        <Pressable onPress={() => onChange(undefined)}>
          <Text style={styles.remover}>Remover foto</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
  preview: { width: '100%', height: 180, borderRadius: 12, marginBottom: 10 },
  linha: { flexDirection: 'row', gap: 10 },
  botao: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  botaoTexto: { color: colors.primary, fontWeight: '600' },
  remover: { color: colors.error, textAlign: 'center', marginTop: 10 },
});

