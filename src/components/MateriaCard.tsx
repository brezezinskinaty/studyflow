import { Image, Pressable, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Materia } from '../models/Materia';
import { colors } from '../constants/colors';
import Card from './ui/Card';

type Props = { materia: Materia; onPress: () => void };

export default function MateriaCard({ materia, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ marginBottom: 14 }, pressed && { opacity: 0.85 }]}>
      <Card style={styles.card}>
        <View style={[styles.circulo, { backgroundColor: materia.cor }]}>
          <Text style={styles.inicial}>{materia.nome.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.conteudo}>
          <Text style={styles.nome}>{materia.nome}</Text>
          {materia.professor ? <Text style={styles.professor}>Prof. {materia.professor}</Text> : null}
          {materia.descricao ? (
            <Text style={styles.descricao} numberOfLines={2}>
              {materia.descricao}
            </Text>
          ) : null}
        </View>
        {materia.fotoUri ? <Image source={{ uri: materia.fotoUri }} style={styles.foto} /> : null}
        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  circulo: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  inicial: { color: colors.white, fontSize: 20, fontWeight: '800' },
  conteudo: { flex: 1 },
  nome: { fontSize: 17, fontWeight: '700', color: colors.text },
  professor: { color: colors.muted, marginTop: 2 },
  descricao: { color: colors.text, marginTop: 4, fontSize: 13 },
  foto: { width: 52, height: 52, borderRadius: 10 },
});
