import { useAuth } from '@/context/AuthContext';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SLIDES = [
  {
    icon: 'flask',
    title: 'Mitos, desmontados',
    text: 'Consulta tus dudas sobre entrenamiento, nutrición y suplementos.',
  },
  {
    icon: 'document-text',
    title: 'Con estudios detrás',
    text: 'Cada respuesta enlaza los estudios científicos que la respaldan.',
  },
  {
    icon: 'shield-checkmark',
    title: 'Sabrás cuánto fiarte',
    text: 'Veredicto claro y nivel de evidencia: alta, media o baja.',
  },
] as const;

export default function Onboarding() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const { token, loading, onboarded, finishOnboarding } = useAuth();

  const isLast = index === SLIDES.length - 1;

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }
  if (token) return <Redirect href="/home" />;
  if (onboarded) return <Redirect href="/login" />;

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  const goToLogin = async () => {
    await finishOnboarding();
    router.replace('/login');
  };

  const next = () => {
    if (isLast) {
      goToLogin();
    } else {
      listRef.current?.scrollToOffset({ offset: (index + 1) * width, animated: true });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        {!isLast && (
          <Pressable onPress={goToLogin}>
            <Text style={styles.skip}>Saltar</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(s) => s.title}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={72} color={colors.primary} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.dots}>
        {SLIDES.map((s, i) => (
          <View key={s.title} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <Pressable style={styles.button} onPress={next}>
        <Text style={styles.buttonText}>{isLast ? 'Empezar' : 'Siguiente'}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background, paddingBottom: spacing.lg },
  topBar: { height: 44, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: spacing.lg },
  skip: { fontSize: 15, fontWeight: '600', color: colors.textMuted },
  slide: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, textAlign: 'center' },
  text: { fontSize: 16, lineHeight: 24, color: colors.textMuted, textAlign: 'center', marginTop: spacing.md },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginVertical: spacing.lg },
  dot: { width: 8, height: 8, borderRadius: radius.pill, backgroundColor: colors.border },
  dotActive: { width: 24, backgroundColor: colors.primary },
  button: {
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    padding: 16,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});