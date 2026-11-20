import { colors, radius } from '@/theme';
import { Verdict } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

const CONFIG = {
  verdadero: { label: 'Verdadero', icon: 'checkmark-circle', color: colors.verdadero, bg: colors.verdaderoSoft },
  falso: { label: 'Falso', icon: 'close-circle', color: colors.falso, bg: colors.falsoSoft },
  matizado: { label: 'Matizado', icon: 'alert-circle', color: colors.matizado, bg: colors.matizadoSoft },
} as const;

export default function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const c = CONFIG[verdict];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Ionicons name={c.icon} size={16} color={c.color} />
      <Text style={[styles.label, { color: c.color }]}>{c.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  label: { fontSize: 13, fontWeight: '700' },
});