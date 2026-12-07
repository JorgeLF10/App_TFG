import ErrorState from '@/components/ErrorState';
import { useAsync } from '@/hooks/useAsync';
import { getExerciseById } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExerciseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: exercise, loading, error, reload } = useAsync(() => getExerciseById(String(id)), [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (error || !exercise) {
    return (
      <View style={styles.center}>
        <ErrorState message={error ?? 'No se encontró el ejercicio'} onRetry={reload} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.md, gap: spacing.md }}>
      {exercise.muscleGroup ? <Text style={styles.group}>{exercise.muscleGroup}</Text> : null}
      <Text style={styles.name}>{exercise.name}</Text>

      {exercise.description ? (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.body}>{exercise.description}</Text>
        </View>
      ) : null}

      <Text style={styles.sectionTitle}>Estudios ({exercise.studies.length})</Text>
      {exercise.studies.length === 0 && (
        <Text style={styles.body}>Todavía no hay estudios asociados a este ejercicio.</Text>
      )}
      {exercise.studies.map((s) => (
        <View key={s.id} style={styles.studyCard}>
          <Ionicons name="document-text" size={22} color={colors.primary} />
          <View style={{ flex: 1, gap: spacing.xs }}>
            <Text style={styles.studyTitle}>{s.title}</Text>
            <Text style={styles.studyMeta}>
              {[s.authors, s.year, s.journal].filter(Boolean).join(' · ')}
            </Text>
            {s.applicationNote ? (
              <View style={styles.noteBox}>
                <Text style={styles.noteLabel}>Aplicación práctica</Text>
                <Text style={styles.noteText}>{s.applicationNote}</Text>
              </View>
            ) : null}
            {s.url ? (
              <Pressable style={styles.linkRow} onPress={() => Linking.openURL(s.url as string)}>
                <Ionicons name="open-outline" size={16} color={colors.primary} />
                <Text style={styles.linkText}>Ver artículo original</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  group: { fontSize: 12, fontWeight: '600', color: colors.primary, textTransform: 'uppercase' },
  name: { fontSize: 26, fontWeight: '800', color: colors.text },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, gap: spacing.sm },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  body: { fontSize: 15, lineHeight: 22, color: colors.textMuted },
  studyCard: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'flex-start',
  },
  studyTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  studyMeta: { fontSize: 13, color: colors.textMuted },
  noteBox: { backgroundColor: colors.primarySoft, borderRadius: radius.sm, padding: spacing.sm, gap: 2 },
  noteLabel: { fontSize: 12, fontWeight: '700', color: colors.primary },
  noteText: { fontSize: 13, lineHeight: 19, color: colors.text },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs },
  linkText: { fontSize: 13, fontWeight: '600', color: colors.primary },
});