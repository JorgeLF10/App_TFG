import { colors, radius, spacing } from '@/theme';
import { Exercise } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: exercise.id } })}
    >
      <View style={styles.icon}>
        <Ionicons name="barbell" size={24} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        {exercise.muscleGroup ? <Text style={styles.group}>{exercise.muscleGroup}</Text> : null}
        <Text style={styles.name}>{exercise.name}</Text>
        <Text style={styles.studies}>{exercise.studies.length} estudio(s)</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  group: { fontSize: 12, fontWeight: '600', color: colors.primary, textTransform: 'uppercase' },
  name: { fontSize: 17, fontWeight: '700', color: colors.text },
  studies: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});