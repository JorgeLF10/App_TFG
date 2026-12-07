import { useSaved } from '@/context/SavedContext';
import { colors, radius, spacing } from '@/theme';
import { Myth } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import VerdictBadge from './VerdictBadge';

export default function MythCard({ myth }: { myth: Myth }) {
  const router = useRouter();
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(myth.id);

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: '/myth/[id]', params: { id: myth.id } })}
    >
      <View style={styles.top}>
        <Text style={styles.category}>{myth.category}</Text>
        <Pressable hitSlop={12} onPress={() => toggleSaved(myth.id)}>
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={saved ? colors.primary : colors.textMuted}
          />
        </Pressable>
      </View>

      <Text style={styles.question}>{myth.question}</Text>
      <VerdictBadge verdict={myth.verdict} />
      <Text style={styles.summary} numberOfLines={3}>
        {myth.summary}
      </Text>

      <View style={styles.footer}>
        <Ionicons name="document-text-outline" size={14} color={colors.textMuted} />
        <Text style={styles.studies}>{myth.studies.length} estudio(s)</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: 12, fontWeight: '600', color: colors.primary, textTransform: 'uppercase' },
  question: { fontSize: 18, fontWeight: '700', color: colors.text },
  summary: { fontSize: 14, lineHeight: 20, color: colors.textMuted },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs },
  studies: { fontSize: 12, color: colors.textMuted },
});