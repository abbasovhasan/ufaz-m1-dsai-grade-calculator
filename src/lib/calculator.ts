import type { Semester, Subject, UE } from '../data/curriculum';

export type UEWeightMode = 'coef' | 'ects';

export interface GradeState {
  /** Raw string inputs keyed by assessment ID (e.g. "14.5" or "") */
  assessments: Record<string, string>;
  /** Optional direct subject grade overrides keyed by subject ID */
  subjectOverrides: Record<string, string>;
  /** Whether a subject is currently using direct override mode */
  useOverride: Record<string, boolean>;
}

export const EMPTY_GRADE_STATE: GradeState = {
  assessments: {},
  subjectOverrides: {},
  useOverride: {},
};

export type MentionLabel =
  | 'Très Bien'
  | 'Bien'
  | 'Assez Bien'
  | 'Passable'
  | 'Ajourné'
  | 'Pending';

export interface SubjectResult {
  subject: Subject;
  average: number | null;
  enteredCount: number;
  totalCount: number;
  isComplete: boolean;
  usedOverride: boolean;
  /** True if subject has an average >= 10 */
  passedSubject: boolean;
}

export interface UEResult {
  ue: UE;
  effectiveWeight: number;
  average: number | null;
  subjectResults: SubjectResult[];
  enteredCount: number;
  totalCount: number;
  isComplete: boolean;
  /** True if UE average >= 10 */
  validatedDirectly: boolean;
  /** True if UE < 10 but compensated by semester >= 10 */
  compensated: boolean;
  /** ECTS earned for this UE (awarded when UE >= 10 OR entire semester >= 10) */
  ectsEarned: number;
}

export interface RattrapageCandidate {
  ueId: string;
  ueName: string;
  ueAverage: number;
  subjectId: string;
  subjectName: string;
  subjectAverage: number;
}

export interface SemesterSummary {
  semester: Semester;
  weightMode: UEWeightMode;
  average: number | null;
  ueResults: UEResult[];
  /** Number of filled input slots across the semester */
  enteredCount: number;
  totalCount: number;
  /** Fraction of total semester weight covered by entered grades (0..1) */
  weightedCompletion: number;
  isComplete: boolean;
  hasAnyGrade: boolean;
  /** True if average !== null and average >= 10 */
  passed: boolean;
  mention: MentionLabel;
  ectsEarned: number;
  /**
   * Minimum uniform grade needed on all remaining ungraded assessments to reach 10.00/20.
   * - `null` when semester is already 100% complete (no remaining weight).
   * - `<= 0` means passing (>= 10/20) is already guaranteed even with 0 on remaining items.
   * - `> 20` means reaching 10/20 is mathematically impossible with remaining items alone.
   */
  neededToPass: number | null;
  /** Maximum possible final semester average if student gets 20/20 on all remaining items */
  maxPossibleAverage: number;
  /** Minimum possible final semester average if student gets 0/20 on all remaining items */
  minPossibleAverage: number;
  /** Eligible subjects for rattrapage when semester average < 10 (max 2 exams allowed) */
  rattrapageCandidates: RattrapageCandidate[];
}

export const PASSING_GRADE = 10;
export const MIN_GRADE = 0;
export const MAX_GRADE = 20;

/**
 * Parses a raw user grade string into a valid number between 0 and 20, or null if empty/invalid.
 * Accepts both dot and comma decimals (e.g. "12,5" or "12.5").
 */
export function parseGrade(raw: string | undefined): number | null {
  if (raw === undefined) return null;
  const trimmed = raw.trim().replace(',', '.');
  if (trimmed === '') return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return null;
  if (value < MIN_GRADE || value > MAX_GRADE) return null;
  return value;
}

/**
 * Checks whether a non-empty raw input is out of valid [0, 20] bounds or non-numeric.
 */
export function isInvalidGradeInput(raw: string | undefined): boolean {
  if (raw === undefined) return false;
  const trimmed = raw.trim();
  if (trimmed === '') return false;
  return parseGrade(trimmed) === null;
}

export function getMention(average: number | null): MentionLabel {
  if (average === null) return 'Pending';
  if (average < PASSING_GRADE) return 'Ajourné';
  if (average >= 16) return 'Très Bien';
  if (average >= 14) return 'Bien';
  if (average >= 12) return 'Assez Bien';
  return 'Passable';
}

export function calculateSubjectResult(
  subject: Subject,
  state: GradeState
): SubjectResult {
  const usingOverride =
    !subject.directEntryOnly && Boolean(state.useOverride[subject.id]);

  if (usingOverride) {
    const grade = parseGrade(state.subjectOverrides[subject.id]);
    return {
      subject,
      average: grade,
      enteredCount: grade !== null ? 1 : 0,
      totalCount: 1,
      isComplete: grade !== null,
      usedOverride: true,
      passedSubject: grade !== null && grade >= PASSING_GRADE,
    };
  }

  let weightedSum = 0;
  let enteredCoef = 0;
  let enteredCount = 0;

  for (const assessment of subject.assessments) {
    const grade = parseGrade(state.assessments[assessment.id]);
    if (grade !== null) {
      weightedSum += grade * assessment.coef;
      enteredCoef += assessment.coef;
      enteredCount += 1;
    }
  }

  const totalCount = subject.assessments.length;
  const average = enteredCoef > 0 ? weightedSum / enteredCoef : null;

  return {
    subject,
    average,
    enteredCount,
    totalCount,
    isComplete: enteredCount === totalCount,
    usedOverride: false,
    passedSubject: average !== null && average >= PASSING_GRADE,
  };
}

export function calculateUEResult(
  ue: UE,
  state: GradeState,
  weightMode: UEWeightMode
): UEResult {
  const subjectResults = ue.subjects.map((sub) =>
    calculateSubjectResult(sub, state)
  );

  let weightedSum = 0;
  let enteredSubCoef = 0;
  let enteredCount = 0;
  let totalCount = 0;

  for (const sr of subjectResults) {
    enteredCount += sr.enteredCount;
    totalCount += sr.totalCount;
    if (sr.average !== null) {
      weightedSum += sr.average * sr.subject.coef;
      enteredSubCoef += sr.subject.coef;
    }
  }

  const average = enteredSubCoef > 0 ? weightedSum / enteredSubCoef : null;
  const isComplete = subjectResults.every((sr) => sr.isComplete);
  const validatedDirectly = average !== null && average >= PASSING_GRADE;

  return {
    ue,
    effectiveWeight: weightMode === 'ects' ? ue.ects : ue.coef,
    average,
    subjectResults,
    enteredCount,
    totalCount,
    isComplete,
    validatedDirectly,
    compensated: false,
    ectsEarned: validatedDirectly ? ue.ects : 0,
  };
}

export function calculateSemesterSummary(
  semester: Semester,
  state: GradeState,
  weightMode: UEWeightMode = 'coef'
): SemesterSummary {
  const ueResults = semester.ues.map((ue) =>
    calculateUEResult(ue, state, weightMode)
  );

  // Hierarchical semester average from UEs with at least one grade
  let semWeightedSum = 0;
  let semEnteredUeWeight = 0;
  let enteredCount = 0;
  let totalCount = 0;

  for (const ur of ueResults) {
    enteredCount += ur.enteredCount;
    totalCount += ur.totalCount;
    if (ur.average !== null) {
      semWeightedSum += ur.average * ur.effectiveWeight;
      semEnteredUeWeight += ur.effectiveWeight;
    }
  }

  const average =
    semEnteredUeWeight > 0 ? semWeightedSum / semEnteredUeWeight : null;
  const isComplete = ueResults.every((ur) => ur.isComplete);
  const hasAnyGrade = enteredCount > 0;
  const passed = average !== null && average >= PASSING_GRADE;

  // Compute exact global weight share per assessment/override for "needed to pass"
  const totalSemWeight = ueResults.reduce((acc, ur) => acc + ur.effectiveWeight, 0);
  let earnedGlobalPoints = 0;
  let enteredGlobalShare = 0;

  for (const ur of ueResults) {
    const ueShare = totalSemWeight > 0 ? ur.effectiveWeight / totalSemWeight : 0;
    const totalSubCoef = ur.ue.subjects.reduce((acc, s) => acc + s.coef, 0);

    for (const sr of ur.subjectResults) {
      const subShare =
        totalSubCoef > 0 ? ueShare * (sr.subject.coef / totalSubCoef) : 0;

      if (sr.usedOverride) {
        if (sr.average !== null) {
          earnedGlobalPoints += subShare * sr.average;
          enteredGlobalShare += subShare;
        }
      } else {
        const totalAssessCoef = sr.subject.assessments.reduce(
          (acc, a) => acc + a.coef,
          0
        );
        for (const assessment of sr.subject.assessments) {
          const grade = parseGrade(state.assessments[assessment.id]);
          if (grade !== null && totalAssessCoef > 0) {
            const assessShare = subShare * (assessment.coef / totalAssessCoef);
            earnedGlobalPoints += assessShare * grade;
            enteredGlobalShare += assessShare;
          }
        }
      }
    }
  }

  const remainingShare = Math.max(0, 1 - enteredGlobalShare);
  const minPossibleAverage = earnedGlobalPoints;
  const maxPossibleAverage = earnedGlobalPoints + remainingShare * MAX_GRADE;

  let neededToPass: number | null = null;
  if (remainingShare > 1e-9) {
    neededToPass = (PASSING_GRADE - earnedGlobalPoints) / remainingShare;
  }

  // Apply UFAZ compensation rule: if semester is passed (>= 10), all UEs in the semester
  // are compensated and all 30 ECTS are earned (when semester is validated).
  const finalizedUEResults = ueResults.map((ur) => {
    const compensated =
      passed && !ur.validatedDirectly && ur.average !== null;
    const ectsEarned =
      passed && isComplete
        ? ur.ue.ects
        : ur.validatedDirectly
          ? ur.ue.ects
          : 0;
    return {
      ...ur,
      compensated,
      ectsEarned,
    };
  });

  const ectsEarned =
    passed && isComplete
      ? semester.totalEcts
      : finalizedUEResults.reduce((acc, ur) => acc + ur.ectsEarned, 0);

  // Rattrapage eligibility (Page 5 of UFAZ 2026-2027 regulation):
  // Available when semester average < 10, for subjects with average < 10 inside UEs with average < 10.
  const rattrapageCandidates: RattrapageCandidate[] = [];
  if (average !== null && average < PASSING_GRADE) {
    for (const ur of finalizedUEResults) {
      if (ur.average !== null && ur.average < PASSING_GRADE) {
        for (const sr of ur.subjectResults) {
          if (sr.average !== null && sr.average < PASSING_GRADE) {
            rattrapageCandidates.push({
              ueId: ur.ue.id,
              ueName: ur.ue.name,
              ueAverage: ur.average,
              subjectId: sr.subject.id,
              subjectName: sr.subject.name,
              subjectAverage: sr.average,
            });
          }
        }
      }
    }
  }

  return {
    semester,
    weightMode,
    average,
    ueResults: finalizedUEResults,
    enteredCount,
    totalCount,
    weightedCompletion: enteredGlobalShare,
    isComplete,
    hasAnyGrade,
    passed,
    mention: getMention(average),
    ectsEarned,
    neededToPass,
    maxPossibleAverage,
    minPossibleAverage,
    rattrapageCandidates,
  };
}

export function formatGrade(value: number | null, digits = 2): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return value.toFixed(digits);
}
