import ErrorState from '@/components/ErrorState';
import EvidenceMeter from '@/components/EvidenceMeter';
import VerdictBadge from '@/components/VerdictBadge';
import { useSaved } from '@/context/SavedContext';
import { useAsync } from '@/hooks/useAsync';
import { getMythById } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { StudyResult } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const RESULT_CONFIG: Record<StudyResult, { label: string; color: string; bg: string }> = {
  apoya: { label: 'Apoya la afirmación', color: colors.verdadero, bg: colors.verdaderoSoft },
  contradice: { label: 'Contradice la afirmación', color: colors.falso, bg: colors.falsoSoft },
  neutral: { label: 'Resultado neutral', color: colors.textMuted, bg: colors.border },
};

export default function MythDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: myth, loading, error, reload } = useAsync(() => getMythById(String(id)), [id]);
  const { isSaved, toggleSaved } = useSaved();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (error || !myth) {
    return (
      <View style={styles.center}>
        <ErrorState message={error ?? 'No se encontró el mito'} onRetry={reload} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.md, gap: spacing.md }}>
      <Text style={styles.category}>{myth.category}</Text>
      <Text style={styles.question}>{myth.question}</Text>
      <VerdictBadge verdict={myth.verdict} large />

      <View style={styles.card}>
        <EvidenceMeter level={myth.evidence} />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Explicación</Text>
        <Text style={styles.body}>{myth.summary}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={[styles.actionBtn, styles.actionPrimary]}
          onPress={() => toggleSaved(myth.id)}
        >
          <Ionicons
            name={isSaved(myth.id) ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color="#fff"
          />
          <Text style={styles.actionPrimaryText}>
            {isSaved(myth.id) ? 'Guardado' : 'Guardar'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.reviewRow}>
        <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
        <Text style={styles.reviewText}>Última revisión: {myth.reviewedAt}</Text>
      </View>

      <Text style={styles.sectionTitle}>Estudios ({myth.studies.length})</Text>
      {myth.studies.map((s) => {
        const r = RESULT_CONFIG[s.result] ?? RESULT_CONFIG.neutral;
        return (
          <View key={s.id} style={styles.studyCard}>
            <Ionicons name="document-text" size={22} color={colors.primary} />
            <View style={{ flex: 1, gap: spacing.xs }}>
              <View style={[styles.resultBadge, { backgroundColor: r.bg }]}>
                <Text style={[styles.resultText, { color: r.color }]}>{r.label}</Text>
              </View>
              <Text style={styles.studyTitle}>{s.title}</Text>
              <Text style={styles.studyMeta}>
                {[s.authors, s.year, s.journal].filter(Boolean).join(' · ')}
              </Text>
              {s.note ? <Text style={styles.studyNote}>{s.note}</Text> : null}
              {s.url ? (
                <Pressable style={styles.linkRow} onPress={() => Linking.openURL(s.url as string)}>
                  <Ionicons name="open-outline" size={16} color={colors.primary} />
                  <Text style={styles.linkText}>Ver artículo original</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  category: { fontSize: 12, fontWeight: '600', color: colors.primary, textTransform: 'uppercase' },
  question: { fontSize: 24, fontWeight: '800', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, gap: spacing.sm },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  body: { fontSize: 15, lineHeight: 22, color: colors.textMuted },
  actions: { flexDirection: 'row', gap: spacing.sm },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 14,
    borderRadius: radius.md,
  },
  actionPrimary: { backgroundColor: colors.primary },
  actionPrimaryText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  reviewRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reviewText: { fontSize: 13, color: colors.textMuted },
  studyCard: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'flex-start',
  },
  resultBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  resultText: { fontSize: 12, fontWeight: '700' },
  studyTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  studyMeta: { fontSize: 13, color: colors.textMuted },
  studyNote: { fontSize: 13, lineHeight: 19, color: colors.text, marginTop: spacing.xs },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs },
  linkText: { fontSize: 13, fontWeight: '600', color: colors.primary },
});