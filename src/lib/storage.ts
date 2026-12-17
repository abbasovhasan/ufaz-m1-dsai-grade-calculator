import { EMPTY_GRADE_STATE, type GradeState, type UEWeightMode } from './calculator';

const STORAGE_KEY = 'ufaz-m1-dsai-grades-v1';
const THEME_KEY = 'ufaz-m1-dsai-theme-v1';

export type ThemeMode = 'light' | 'dark';

export interface PersistedData {
  activeSemester: 's1' | 's2';
  weightMode: UEWeightMode;
  grades: Record<'s1' | 's2', GradeState>;
}

const DEFAULT_DATA: PersistedData = {
  activeSemester: 's1',
  weightMode: 'coef',
  grades: {
    s1: { ...EMPTY_GRADE_STATE },
    s2: { ...EMPTY_GRADE_STATE },
  },
};

function sanitizeStringRecord(input: unknown): Record<string, string> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    if (typeof k === 'string' && typeof v === 'string' && k.length <= 64 && v.length <= 16) {
      result[k] = v;
    }
  }
  return result;
}

function sanitizeBoolRecord(input: unknown): Record<string, boolean> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const result: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    if (typeof k === 'string' && typeof v === 'boolean' && k.length <= 64) {
      result[k] = v;
    }
  }
  return result;
}

function sanitizeGradeState(input: unknown): GradeState {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      assessments: {},
      subjectOverrides: {},
      useOverride: {},
    };
  }
  const obj = input as Record<string, unknown>;
  return {
    assessments: sanitizeStringRecord(obj.assessments),
    subjectOverrides: sanitizeStringRecord(obj.subjectOverrides),
    useOverride: sanitizeBoolRecord(obj.useOverride),
  };
}

export function sanitizePersistedData(raw: unknown): PersistedData | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const activeSemester = obj.activeSemester === 's2' ? 's2' : 's1';
  const weightMode: UEWeightMode = obj.weightMode === 'ects' ? 'ects' : 'coef';
  const gradesObj =
    obj.grades && typeof obj.grades === 'object' && !Array.isArray(obj.grades)
      ? (obj.grades as Record<string, unknown>)
      : {};

  return {
    activeSemester,
    weightMode,
    grades: {
      s1: sanitizeGradeState(gradesObj.s1),
      s2: sanitizeGradeState(gradesObj.s2),
    },
  };
}

export function loadPersistedData(): PersistedData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as unknown;
    return sanitizePersistedData(parsed) ?? DEFAULT_DATA;
  } catch {
    return DEFAULT_DATA;
  }
}

export function savePersistedData(data: PersistedData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota or private-mode errors gracefully
  }
}

export function loadTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback to light
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}
