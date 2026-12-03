import { StyleSheet, Text, View } from 'react-native';
import Card from './ui/Card';
import { colors } from '../constants/colors';
import { SessaoEstudo } from '../models/SessaoEstudo';
import { formatarDuracao } from '../utils/formatters';

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const ALTURA = 110;

function chaveDoDia(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export default function GraficoSemanal({ sessoes }: { sessoes: SessaoEstudo[] }) {
  // Monta os últimos 7 dias (do mais antigo ao de hoje)
  const dias = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (6 - i));
    return { data: d, segundos: 0 };
  });

  const indice: Record<string, number> = {};
  dias.forEach((d, i) => (indice[chaveDoDia(d.data)] = i));

  sessoes.forEach((s) => {
    const quando: Date = s.criadoEm?.toDate ? s.criadoEm.toDate() : new Date();
    const i = indice[chaveDoDia(quando)];
    if (i !== undefined) dias[i].segundos += s.duracaoSegundos;
  });

  const maximo = Math.max(...dias.map((d) => d.segundos), 1);
  const totalSemana = dias.reduce((soma, d) => soma + d.segundos, 0);

  return (
    <Card>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Estudo da semana</Text>
        <Text style={styles.total}>{formatarDuracao(totalSemana)}</Text>
      </View>

      <View style={styles.barras}>
        {dias.map((d, i) => {
          const hoje = i === 6;
          const altura = d.segundos > 0 ? Math.max(6, (d.segundos / maximo) * ALTURA) : 4;
          return (
            <View key={i} style={styles.coluna}>
              <Text style={styles.valor}>{d.segundos > 0 ? Math.round(d.segundos / 60) + 'm' : ''}</Text>
              <View
                style={[
                  styles.barra,
                  { height: altura },
                  d.segundos === 0 && { backgroundColor: colors.border },
                  hoje && d.segundos > 0 && { backgroundColor: colors.primaryDark },
                ]}
              />
              <Text style={[styles.dia, hoje && styles.diaHoje]}>{DIAS[d.data.getDay()]}</Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  cabecalho: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  titulo: { fontSize: 16, fontWeight: '800', color: colors.text },
  total: { fontSize: 14, fontWeight: '700', color: colors.primary },
  barras: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: ALTURA + 44 },
  coluna: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  barra: { width: 22, borderRadius: 8, backgroundColor: colors.primary },
  valor: { fontSize: 10, color: colors.muted, marginBottom: 4, height: 14 },
  dia: { fontSize: 11, color: colors.muted, marginTop: 6 },
  diaHoje: { color: colors.primary, fontWeight: '800' },
});
