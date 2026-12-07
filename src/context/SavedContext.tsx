import { useAuth } from '@/context/AuthContext';
import { getSavedMyths, saveMyth, unsaveMyth } from '@/services/api';
import { Myth } from '@/types';
import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

interface SavedContextValue {
  savedIds: string[];
  savedMyths: Myth[];
  loading: boolean;
  error: string | null;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const SavedContext = createContext<SavedContextValue | null>(null);

export function SavedProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth();
  const [savedMyths, setSavedMyths] = useState<Myth[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef<Set<string>>(new Set());

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getSavedMyths();
      setSavedMyths(list);
      setSavedIds(list.map((m) => m.id));
    } catch (e: any) {
      setError(e?.message ?? 'No se pudieron cargar los guardados');
    } finally {
      setLoading(false);
    }
  }, []);

  // Al iniciar sesión se cargan los guardados del usuario; al cerrarla se vacían
  useEffect(() => {
    if (!token) {
      setSavedMyths([]);
      setSavedIds([]);
      setError(null);
      return;
    }
    refresh();
  }, [token, refresh]);

  const isSaved = (id: string) => savedIds.includes(id);

  const toggleSaved = async (id: string) => {
    if (pending.current.has(id)) return; // evita doble toque
    pending.current.add(id);

    const wasSaved = savedIds.includes(id);
    // Actualización inmediata en pantalla
    setSavedIds((prev) => (wasSaved ? prev.filter((x) => x !== id) : [...prev, id]));

    try {
      if (wasSaved) await unsaveMyth(id);
      else await saveMyth(id);
      await refresh();
    } catch (e: any) {
      // Se revierte el cambio si el servidor falla
      setSavedIds((prev) => (wasSaved ? [...prev, id] : prev.filter((x) => x !== id)));
      Alert.alert('No se pudo actualizar', e?.message ?? 'Inténtalo de nuevo');
    } finally {
      pending.current.delete(id);
    }
  };

  return (
    <SavedContext.Provider value={{ savedIds, savedMyths, loading, error, isSaved, toggleSaved, refresh }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved debe usarse dentro de <SavedProvider>');
  return ctx;
}