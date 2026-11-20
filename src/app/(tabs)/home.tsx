import MythCard from '@/components/MythCard';
import { getMyths } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { Myth } from '@/types';
import { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = ['Todo', 'Nutrición', 'Entrenamiento', 'Suplementos', 'Descanso'];

export default function Home() {
  const [myths, setMyths] = useState<Myth[]>([]);

  useEffect(() => {
    getMyths().then(setMyths);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={myths}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MythCard myth={item} />}
        contentContainerStyle={{ padding: spacing.md }}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Text style={styles.title}>TrueFit</Text>
            <Text style={styles.subtitle}>Mitos y dudas, resueltos con ciencia</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: spacing.md }}>
              {CATEGORIES.map((c, i) => (
                <View key={c} style={[styles.chip, i === 0 && styles.chipActive]}>
                  <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: { fontSize: 28, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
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
});