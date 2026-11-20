import MythCard from '@/components/MythCard';
import { getMyths } from '@/services/api';
import { colors, radius, spacing } from '@/theme';
import { Myth } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Solo para diseñar: pon true para ver la pantalla vacía
const SHOW_EMPTY = false;

export default function Saved() {
  const [myths, setMyths] = useState<Myth[]>([]);

  useEffect(() => {
    getMyths().then((all) => setMyths(SHOW_EMPTY ? [] : all.slice(0, 2)));
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={myths}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MythCard myth={item} />}
        contentContainerStyle={{ padding: spacing.md, flexGrow: 1 }}
        ListHeaderComponent={
          <View style={{ marginBottom: spacing.md }}>
            <Text style={styles.title}>Guardados</Text>
            {myths.length > 0 && (
              <Text style={styles.subtitle}>{myths.length} mitos guardados</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.iconCircle}>
              <Ionicons name="bookmark-outline" size={40} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Aún no has guardado nada</Text>
            <Text style={styles.emptyText}>
              Guarda los mitos que te interesen para consultarlos cuando quieras.
            </Text>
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