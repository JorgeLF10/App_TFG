import MythCard from '@/components/MythCard';
import { getMyths } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { Myth } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Solo para diseñar: cambia entre 'inicio', 'resultados' y 'vacio'
const PREVIEW = 'resultados' as 'inicio' | 'resultados' | 'vacio';

const TOPICS = ['Creatina', 'Proteína', 'Ayuno intermitente', 'Cardio', 'Estiramientos', 'Sueño', 'Carbohidratos'];
const RECENT = ['¿Es malo entrenar en ayunas?', '¿Cuánta proteína necesito?'];

export default function Search() {
  const [myths, setMyths] = useState<Myth[]>([]);

  useEffect(() => {
    getMyths().then(setMyths);
  }, []);

  const queryText = PREVIEW === 'inicio' ? '' : PREVIEW === 'vacio' ? 'zumo detox' : 'proteína';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Buscar</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Busca un mito o una duda..."
          placeholderTextColor={colors.textMuted}
          defaultValue={queryText}
        />
        {PREVIEW !== 'inicio' && <Ionicons name="close-circle" size={20} color={colors.textMuted} />}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.lg, flexGrow: 1 }}>
        {PREVIEW === 'inicio' && (
          <>
            <Text style={styles.section}>Temas populares</Text>
            <View style={styles.chips}>
              {TOPICS.map((t) => (
                <View key={t} style={styles.chip}>
                  <Text style={styles.chipText}>{t}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.section}>Búsquedas recientes</Text>
            {RECENT.map((r) => (
              <View key={r} style={styles.recentRow}>
                <Ionicons name="time-outline" size={18} color={colors.textMuted} />
                <Text style={styles.recentText}>{r}</Text>
              </View>
            ))}
          </>
        )}

        {PREVIEW === 'resultados' && (
          <>
            <Text style={styles.count}>
              {myths.length} resultados para "{queryText}"
            </Text>
            {myths.map((m) => (
              <MythCard key={m.id} myth={m} />
            ))}
          </>
        )}

        {PREVIEW === 'vacio' && (
          <View style={styles.empty}>
            <View style={styles.iconCircle}>
              <Ionicons name="search-outline" size={40} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Sin resultados</Text>
            <Text style={styles.emptyText}>
              No encontramos nada para "{queryText}". Prueba con otras palabras o revisa los temas populares.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
  },
  input: { flex: 1, paddingVertical: 14, fontSize: 16, color: colors.text },
  section: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  chipText: { color: colors.primary, fontWeight: '600', fontSize: 14 },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  recentText: { fontSize: 15, color: colors.text },
  count: { fontSize: 14, color: colors.textMuted, marginTop: spacing.md, marginBottom: spacing.md },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.xl },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  emptyText: { fontSize: 14, color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm, lineHeight: 20 },
});