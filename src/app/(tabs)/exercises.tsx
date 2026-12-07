import ErrorState from '@/components/ErrorState';
import ExerciseCard from '@/components/ExerciseCard';
import { useAsync } from '@/hooks/useAsync';
import { getExercises } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Exercises() {
  const { data, loading, error, reload } = useAsync(getExercises);
  const [selected, setSelected] = useState('Todos');

  const exercises = data ?? [];
  const groups = [
    'Todos',
    ...Array.from(new Set(exercises.map((e) => e.muscleGroup).filter((g): g is string => !!g))),
  ];
  const visible = selected === 'Todos' ? exercises : exercises.filter((e) => e.muscleGroup === selected);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={visible}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => <ExerciseCard exercise={item} />}
        contentContainerStyle={{ padding: spacing.md, flexGrow: 1 }}
        refreshing={loading && data !== null}
        onRefresh={reload}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Text style={styles.title}>Ejercicios</Text>
            <Text style={styles.subtitle}>Qué dice la ciencia sobre cada ejercicio</Text>
            {error && data !== null && (
              <Text style={styles.offline}>No se pudo actualizar. Mostrando los últimos datos cargados.</Text>
            )}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.md }}>
              {groups.map((g) => {
                const active = g === selected;
                return (
                  <Pressable
                    key={g}
                    onPress={() => setSelected(g)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{g}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : (
            <Text style={styles.empty}>Todavía no hay ejercicios en este grupo.</Text>
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: { fontSize: 28, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  offline: { fontSize: 13, color: colors.matizado, marginTop: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 14, color: colors.text },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl },
});