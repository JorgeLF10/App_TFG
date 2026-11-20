import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OPTIONS = [
  { icon: 'person-outline', label: 'Editar perfil' },
  { icon: 'notifications-outline', label: 'Notificaciones' },
  { icon: 'color-palette-outline', label: 'Apariencia' },
  { icon: 'help-circle-outline', label: 'Ayuda y soporte' },
] as const;

export default function Profile() {
    const router = useRouter();
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#fff" />
        </View>
        <Text style={styles.name}>Tu nombre</Text>
        <Text style={styles.email}>correo@ejemplo.com</Text>
      </View>

      <View style={styles.card}>
        {OPTIONS.map((o, i) => (
          <Pressable key={o.label} style={[styles.row, i < OPTIONS.length - 1 && styles.rowBorder]}>
            <Ionicons name={o.icon} size={22} color={colors.primary} />
            <Text style={styles.rowText}>{o.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.logout} onPress={() => router.replace('/')}>
        <Ionicons name="log-out-outline" size={20} color={colors.falso} />
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md },
  header: { alignItems: 'center', marginVertical: spacing.lg },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  email: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowText: { flex: 1, fontSize: 16, color: colors.text },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    padding: spacing.md,
  },
  logoutText: { color: colors.falso, fontSize: 16, fontWeight: '600' },
});