import EvidenceMeter from '@/components/EvidenceMeter';
import VerdictBadge from '@/components/VerdictBadge';
import { getMythById } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { Myth } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function MythDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [myth, setMyth] = useState<Myth>();

  useEffect(() => {
    if (id) getMythById(id).then(setMyth);
  }, [id]);

  if (!myth) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.textMuted }}>Cargando...</Text>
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
        <Pressable style={[styles.actionBtn, styles.actionPrimary]}>
          <Ionicons name="bookmark-outline" size={20} color="#fff" />
          <Text style={styles.actionPrimaryText}>Guardar</Text>
        </Pressable>
        <Pressable style={[styles.actionBtn, styles.actionSecondary]}>
          <Ionicons name="share-social-outline" size={20} color={colors.primary} />
          <Text style={styles.actionSecondaryText}>Compartir</Text>
        </Pressable>
      </View>

      <View style={styles.reviewRow}>
        <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
        <Text style={styles.reviewText}>Última revisión: {myth.reviewedAt}</Text>
      </View>

      <Text style={styles.sectionTitle}>Estudios ({myth.studies.length})</Text>
      {myth.studies.map((s) => (
        <View key={s.id} style={styles.studyCard}>
          <Ionicons name="document-text" size={22} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.studyTitle}>{s.title}</Text>
            <Text style={styles.studyMeta}>
              {s.authors} · {s.year} · {s.journal}
            </Text>
          </View>
          <Ionicons name="open-outline" size={18} color={colors.textMuted} />
        </View>
      ))}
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
  actionSecondary: { backgroundColor: colors.primarySoft },
  actionSecondaryText: { color: colors.primary, fontSize: 15, fontWeight: '700' },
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
  studyTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  studyMeta: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
});