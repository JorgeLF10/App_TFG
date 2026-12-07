import { colors, radius } from '@/theme';
import { Verdict } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

const CONFIG = {
  verdadero: { label: 'Verdadero', icon: 'checkmark-circle', color: colors.verdadero, bg: colors.verdaderoSoft },
  falso: { label: 'Falso', icon: 'close-circle', color: colors.falso, bg: colors.falsoSoft },
  'a medias': { label: 'A medias', icon: 'alert-circle', color: colors.matizado, bg: colors.matizadoSoft },
} as const;

export default function VerdictBadge({ verdict, large = false }: { verdict: Verdict; large?: boolean }) {
  const c = CONFIG[verdict] ?? CONFIG['a medias'];

  return (
    <View style={[styles.badge, { backgroundColor: c.bg }, large && styles.badgeLarge]}>
      <Ionicons name={c.icon} size={large ? 22 : 16} color={c.color} />
      <Text style={[styles.label, { color: c.color }, large && styles.labelLarge]}>{c.label}</Text>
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
  badgeLarge: { paddingHorizontal: 14, paddingVertical: 8, gap: 6 },
  label: { fontSize: 13, fontWeight: '700' },
  labelLarge: { fontSize: 17 },
});