import { colors, radius, spacing } from '@/theme';
import { Evidence } from '@/types';
import { StyleSheet, Text, View } from 'react-native';

const LEVELS = {
  alta: { bars: 3, label: 'Evidencia alta', hint: 'Respaldada por varios estudios sólidos.' },
  media: { bars: 2, label: 'Evidencia media', hint: 'Hay estudios, pero con limitaciones o resultados mixtos.' },
  baja: { bars: 1, label: 'Evidencia baja', hint: 'Pocos estudios o de poca calidad.' },
} as const;

export default function EvidenceMeter({ level }: { level: Evidence }) {
  const l = LEVELS[level];

  return (
    <View style={styles.container}>
      <View style={styles.bars}>
        {[1, 2, 3].map((n) => (
          <View key={n} style={[styles.bar, n <= l.bars && styles.barFilled]} />
        ))}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{l.label}</Text>
        <Text style={styles.hint}>{l.hint}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  bar: { width: 8, height: 28, borderRadius: radius.sm, backgroundColor: colors.border },
  barFilled: { backgroundColor: colors.primary },
  label: { fontSize: 15, fontWeight: '700', color: colors.text },
  hint: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
});