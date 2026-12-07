import ErrorState from '@/components/ErrorState';
import MythCard from '@/components/MythCard';
import { useAsync } from '@/hooks/useAsync';
import { colors, radius, spacing } from '@/theme';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getMyths } from '../../services/api';

export default function Home() {
  const { data, loading, error, reload } = useAsync(getMyths);
  const [selected, setSelected] = useState('Todo');

  const myths = data ?? [];
  const categories = ['Todo', ...Array.from(new Set(myths.map((m) => m.category)))];
  const visible = selected === 'Todo' ? myths : myths.filter((m) => m.category === selected);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={visible}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MythCard myth={item} />}
        contentContainerStyle={{ padding: spacing.md }}
        refreshing={loading && data !== null}
        onRefresh={reload}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Text style={styles.title}>TrueFit</Text>
            <Text style={styles.subtitle}>Mitos y dudas, resueltos con ciencia</Text>
            {error && data !== null && (
              <Text style={styles.offline}>No se pudo actualizar. Mostrando los últimos datos cargados.</Text>
            )}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.md }}>
              {categories.map((c) => {
                const active = c === selected;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setSelected(c)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{c}</Text>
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
            <Text style={styles.empty}>Todavía no hay mitos en esta categoría.</Text>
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