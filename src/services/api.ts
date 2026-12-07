import { Evidence, Exercise, Myth, Verdict } from '../types';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8089/api';

// --- Sesión: la gestiona AuthContext ---
let authToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

// --- Peticiones ---
class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type Options = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  auth?: boolean;
};

async function request<T>(path: string, { method = 'GET', body, auth = false }: Options = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);
  try {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (auth && authToken) headers.Authorization = `Bearer ${authToken}`;

    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (!res.ok) {
      if (res.status === 401 && auth) {
        onUnauthorized?.();
        throw new ApiError('Tu sesión ha caducado. Inicia sesión de nuevo.', 401);
      }
      let detail = `Error ${res.status}`;
      try {
        const problem = await res.json();
        if (problem?.detail) detail = problem.detail;
      } catch {
        
      }
      throw new ApiError(detail, res.status);
    }

    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  } catch (e: any) {
    if (e instanceof ApiError) throw e;
    if (e?.name === 'AbortError') throw new Error('El servidor tarda demasiado en responder,inténtalo de nuevo.');
    throw new Error('No se pudo conectar con el servidor');
  } finally {
    clearTimeout(timeout);
  }
}

// --- Tipos de la API ---
type ApiStudy = {
  id: number;
  title: string;
  authors: string;
  year: number;
  journal: string | null;
  url: string | null;
  result: 'apoya' | 'contradice' | 'neutral';
  note: string | null;
};

type ApiMyth = {
  id: number;
  question: string;
  verdict: Verdict;
  evidence: Evidence;
  reviewedAt: string | null;
  summary: string;
  category: string;
  studies: ApiStudy[];
};

type ApiExerciseStudy = {
  id: number;
  title: string;
  authors: string;
  year: number;
  journal: string | null;
  url: string | null;
  applicationNote: string | null;
};

type ApiExercise = {
  id: number;
  name: string;
  description: string | null;
  muscleGroup: string | null;
  studies: ApiExerciseStudy[];
};

export type User = { id: number; name: string; email: string };
export type AuthResponse = { token: string; user: User };

function toMyth(m: ApiMyth): Myth {
  return {
    ...m,
    id: String(m.id),
    studies: m.studies.map((s) => ({ ...s, id: String(s.id) })),
  } as unknown as Myth;
}

function toExercise(e: ApiExercise): Exercise {
  return {
    ...e,
    id: String(e.id),
    studies: e.studies.map((s) => ({ ...s, id: String(s.id) })),
  };
}

// --- Mitos (públicos) ---
export async function getMyths(): Promise<Myth[]> {
  return (await request<ApiMyth[]>('/mitos')).map(toMyth);
}

export async function getMythById(id: string): Promise<Myth> {
  return toMyth(await request<ApiMyth>(`/mitos/${id}`));
}

export async function searchMyths(text: string): Promise<Myth[]> {
  const q = encodeURIComponent(text.trim());
  return (await request<ApiMyth[]>(`/mitos?search=${q}`)).map(toMyth);
}

export async function getMythsByCategory(category: string): Promise<Myth[]> {
  const c = encodeURIComponent(category);
  return (await request<ApiMyth[]>(`/mitos?category=${c}`)).map(toMyth);
}

export async function getCategories(): Promise<string[]> {
  return request<string[]>('/categorias');
}

// --- Ejercicios (públicos) ---
export async function getExercises(): Promise<Exercise[]> {
  return (await request<ApiExercise[]>('/ejercicios')).map(toExercise);
}

export async function getExerciseById(id: string): Promise<Exercise> {
  return toExercise(await request<ApiExercise>(`/ejercicios/${id}`));
}

// --- Cuenta ---
export function registerUser(name: string, email: string, password: string) {
  return request<AuthResponse>('/auth/registro', { method: 'POST', body: { name, email, password } });
}

export function loginUser(email: string, password: string) {
  return request<AuthResponse>('/auth/login', { method: 'POST', body: { email, password } });
}

export function getMe() {
  return request<User>('/auth/yo', { auth: true });
}

// --- Guardados (requieren sesión) ---
export async function getSavedMyths(): Promise<Myth[]> {
  return (await request<ApiMyth[]>('/guardados', { auth: true })).map(toMyth);
}

export function saveMyth(id: string) {
  return request<void>(`/guardados/${id}`, { method: 'PUT', auth: true });
}

export function unsaveMyth(id: string) {
  return request<void>(`/guardados/${id}`, { method: 'DELETE', auth: true });
}