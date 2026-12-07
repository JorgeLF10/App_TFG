import ErrorState from '@/components/ErrorState';
import MythCard from '@/components/MythCard';
import { useSaved } from '@/context/SavedContext';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Saved() {
  const { savedMyths, loading, error, refresh } = useSaved();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={savedMyths}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MythCard myth={item} />}
        contentContainerStyle={{ padding: spacing.md, flexGrow: 1 }}
        refreshing={loading && savedMyths.length > 0}
        onRefresh={refresh}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Text style={styles.title}>Guardados</Text>
            {savedMyths.length > 0 && (
              <Text style={styles.subtitle}>
                {savedMyths.length} {savedMyths.length === 1 ? 'mito guardado' : 'mitos guardados'}
              </Text>
            )}
            {error && savedMyths.length > 0 && (
              <Text style={styles.offline}>No se pudo actualizar. Mostrando los últimos datos cargados.</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
          ) : error ? (
            <ErrorState message={error} onRetry={refresh} />
          ) : (
            <View style={styles.empty}>
              <View style={styles.iconCircle}>
                <Ionicons name="bookmark-outline" size={40} color={colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>Aún no has guardado nada</Text>
              <Text style={styles.emptyText}>
                Guarda los mitos que te interesen para consultarlos cuando quieras.
              </Text>
            </View>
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
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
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