import ErrorState from '@/components/ErrorState';
import MythCard from '@/components/MythCard';
import { searchMyths } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { Myth } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TOPICS = ['Creatina', 'Proteína', 'Ayuno intermitente', 'Cardio', 'Estiramientos', 'Sueño', 'Carbohidratos'];
const RECENT_KEY = 'truefit:recent';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Myth[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const hasQuery = query.trim().length > 0;

  // Cargar búsquedas recientes
  useEffect(() => {
    AsyncStorage.getItem(RECENT_KEY)
      .then((raw) => {
        if (raw) setRecent(JSON.parse(raw));
      })
      .catch(() => {});
  }, []);

  // Buscar cada vez que cambia el texto (con una pequeña espera)
  useEffect(() => {
    if (!hasQuery) {
      setResults([]);
      setError(null);
      return;
    }
    let active = true;
    const timer = setTimeout(() => {
      setError(null);
      searchMyths(query)
        .then((r) => active && setResults(r))
        .catch((e) => active && setError(e.message));
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, hasQuery]);

  const saveRecent = (text: string) => {
    const t = text.trim();
    if (!t) return;
    const next = [t, ...recent.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 5);
    setRecent(next);
    AsyncStorage.setItem(RECENT_KEY, JSON.stringify(next)).catch(() => {});
  };

  const clearRecent = () => {
    setRecent([]);
    AsyncStorage.removeItem(RECENT_KEY).catch(() => {});
  };

  const pickTerm = (text: string) => {
    setQuery(text);
    saveRecent(text);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Buscar</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Busca un mito o una duda..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          onSubmitEditing={() => saveRecent(query)}
          autoCorrect={false}
        />
        {hasQuery && (
          <Pressable hitSlop={10} onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={20} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: spacing.lg, flexGrow: 1 }}
      >
        {!hasQuery && (
          <>
            <Text style={styles.section}>Temas populares</Text>
            <View style={styles.chips}>
              {TOPICS.map((t) => (
                <Pressable key={t} style={styles.chip} onPress={() => pickTerm(t)}>
                  <Text style={styles.chipText}>{t}</Text>
                </Pressable>
              ))}
            </View>

            {recent.length > 0 && (
              <>
                <View style={styles.sectionRow}>
                  <Text style={styles.sectionInline}>Búsquedas recientes</Text>
                  <Pressable onPress={clearRecent}>
                    <Text style={styles.clear}>Borrar</Text>
                  </Pressable>
                </View>
                {recent.map((r) => (
                  <Pressable key={r} style={styles.recentRow} onPress={() => setQuery(r)}>
                    <Ionicons name="time-outline" size={18} color={colors.textMuted} />
                    <Text style={styles.recentText}>{r}</Text>
                  </Pressable>
                ))}
              </>
            )}
          </>
        )}

        {hasQuery && results.length > 0 && (
          <>
            <Text style={styles.count}>
              {results.length} {results.length === 1 ? 'resultado' : 'resultados'} para "{query.trim()}"
            </Text>
            {results.map((m) => (
              <MythCard key={m.id} myth={m} />
            ))}
          </>
        )}

        {hasQuery && error && <ErrorState message={error} onRetry={() => setQuery(query + ' ')} />}

        {hasQuery && !error && results.length === 0 && (
          <View style={styles.empty}>
            <View style={styles.iconCircle}>
              <Ionicons name="search-outline" size={40} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Sin resultados</Text>
            <Text style={styles.emptyText}>
              No encontramos nada para "{query.trim()}". Prueba con otras palabras o revisa los temas populares.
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
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionInline: { fontSize: 16, fontWeight: '700', color: colors.text },
  clear: { fontSize: 14, fontWeight: '600', color: colors.primary },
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