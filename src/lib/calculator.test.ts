import { describe, expect, it } from 'vitest';
import { CURRICULUM } from '../data/curriculum';
import {
  calculateSemesterSummary,
  EMPTY_GRADE_STATE,
  getMention,
  isInvalidGradeInput,
  parseGrade,
  type GradeState,
} from './calculator';

function fillAllAssessments(
  semesterId: 's1' | 's2',
  value: number
): GradeState {
  const assessments: Record<string, string> = {};
  for (const ue of CURRICULUM[semesterId].ues) {
    for (const sub of ue.subjects) {
      for (const a of sub.assessments) {
        assessments[a.id] = String(value);
      }
    }
  }
  return { assessments, subjectOverrides: {}, useOverride: {} };
}

describe('parseGrade & validation', () => {
  it('parses valid grades with dot or comma decimals', () => {
    expect(parseGrade('0')).toBe(0);
    expect(parseGrade('20')).toBe(20);
    expect(parseGrade('14.75')).toBe(14.75);
    expect(parseGrade('12,5')).toBe(12.5);
    expect(parseGrade(' 10 ')).toBe(10);
  });

  it('rejects empty, non-numeric, negative, or > 20 values', () => {
    expect(parseGrade('')).toBeNull();
    expect(parseGrade('   ')).toBeNull();
    expect(parseGrade('-1')).toBeNull();
    expect(parseGrade('20.01')).toBeNull();
    expect(parseGrade('abc')).toBeNull();
    expect(isInvalidGradeInput('')).toBe(false);
    expect(isInvalidGradeInput('15')).toBe(false);
    expect(isInvalidGradeInput('21')).toBe(true);
    expect(isInvalidGradeInput('-0.5')).toBe(true);
  });
});

describe('UFAZ Curriculum integrity', () => {
  it('has exactly 30 ECTS in Semester 1 and Semester 2', () => {
    const s1Ects = CURRICULUM.s1.ues.reduce((s, u) => s + u.ects, 0);
    const s2Ects = CURRICULUM.s2.ues.reduce((s, u) => s + u.ects, 0);
    expect(s1Ects).toBe(30);
    expect(s2Ects).toBe(30);
  });

  it('has maquette UE coef sum 29 in S1 (Soft Skills 1 coef=5, ECTS=6) and 30 in S2', () => {
    const s1Coef = CURRICULUM.s1.ues.reduce((s, u) => s + u.coef, 0);
    const s2Coef = CURRICULUM.s2.ues.reduce((s, u) => s + u.coef, 0);
    expect(s1Coef).toBe(29);
    expect(s2Coef).toBe(30);
  });
});

describe('calculateSemesterSummary', () => {
  it('returns pending state when no grades are entered', () => {
    const summary = calculateSemesterSummary(CURRICULUM.s1, EMPTY_GRADE_STATE);
    expect(summary.average).toBeNull();
    expect(summary.hasAnyGrade).toBe(false);
    expect(summary.isComplete).toBe(false);
    expect(summary.passed).toBe(false);
    expect(summary.mention).toBe('Pending');
    expect(summary.neededToPass).toBeCloseTo(10, 5);
    expect(summary.rattrapageCandidates).toHaveLength(0);
  });

  it('passes at exact 10.00/20 and fails at 9.99/20', () => {
    const passSummary = calculateSemesterSummary(
      CURRICULUM.s1,
      fillAllAssessments('s1', 10)
    );
    expect(passSummary.average).toBeCloseTo(10, 6);
    expect(passSummary.passed).toBe(true);
    expect(passSummary.isComplete).toBe(true);
    expect(passSummary.ectsEarned).toBe(30);
    expect(passSummary.mention).toBe('Pass');
    expect(passSummary.neededToPass).toBeNull();

    const failSummary = calculateSemesterSummary(
      CURRICULUM.s1,
      fillAllAssessments('s1', 9.99)
    );
    expect(failSummary.average).toBeCloseTo(9.99, 6);
    expect(failSummary.passed).toBe(false);
    expect(failSummary.ectsEarned).toBe(0);
    expect(failSummary.mention).toBe('Not Passed');
  });

  it('compensates a failed UE when semester average >= 10 (no eliminatory grade)', () => {
    const state = fillAllAssessments('s1', 12);
    // Fail Applied Mathematics 1 with 4/20
    state.assessments['s1-math-ct'] = '4';
    state.assessments['s1-math-ee'] = '4';

    const summary = calculateSemesterSummary(CURRICULUM.s1, state, 'coef');
    // Expected: (4*3 + 12*(29-3)) / 29 = (12 + 312) / 29 = 324 / 29 = 11.1724...
    expect(summary.average).toBeCloseTo(324 / 29, 5);
    expect(summary.passed).toBe(true);
    expect(summary.ectsEarned).toBe(30);

    const mathUe = summary.ueResults.find((u) => u.ue.id === 's1-ue-math')!;
    expect(mathUe.average).toBeCloseTo(4, 5);
    expect(mathUe.validatedDirectly).toBe(false);
    expect(mathUe.compensated).toBe(true);
    expect(mathUe.ectsEarned).toBe(3);
    expect(summary.rattrapageCandidates).toHaveLength(0);
  });

  it('respects Soft Skills 1 weighting difference between maquette coef (5) and ECTS (6)', () => {
    const state = fillAllAssessments('s1', 10);
    // Give Soft Skills 1 all 20/20
    state.assessments['s1-eng1-oral'] = '20';
    state.assessments['s1-eng1-hw'] = '20';
    state.assessments['s1-eng1-ct'] = '20';
    state.assessments['s1-comm-oral'] = '20';

    const byCoef = calculateSemesterSummary(CURRICULUM.s1, state, 'coef');
    const byEcts = calculateSemesterSummary(CURRICULUM.s1, state, 'ects');

    // Coef mode: (24*10 + 5*20) / 29 = 340 / 29
    expect(byCoef.average).toBeCloseTo(340 / 29, 5);
    // ECTS mode: (24*10 + 6*20) / 30 = 360 / 30 = 12
    expect(byEcts.average).toBeCloseTo(12, 5);
  });

  it('identifies rattrapage candidates ONLY when semester < 10, UE < 10, AND subject < 10', () => {
    const state = fillAllAssessments('s1', 8);
    // Pass UE Programming 1 overall (ADSA = 8, DMML = 14, Python = 14 -> UE avg = 12 >= 10)
    // Even though ADSA is 8 < 10, its parent UE is 12 >= 10, so ADSA is NOT eligible for rattrapage!
    state.assessments['s1-dmml-report'] = '14';
    state.assessments['s1-dmml-exam'] = '14';
    state.assessments['s1-python-proj'] = '14';
    state.assessments['s1-python-hw'] = '14';

    // Inside UE AI 1: Data Science = 11 (>=10), Deep Learning = 6 (<10) -> UE avg = 8.5 (<10)
    // Only Deep Learning should be eligible inside AI 1!
    state.assessments['s1-ds-final'] = '11';
    state.assessments['s1-ds-mp1'] = '11';
    state.assessments['s1-ds-mp2'] = '11';
    state.assessments['s1-dl-mid'] = '6';
    state.assessments['s1-dl-ct'] = '6';
    state.assessments['s1-dl-proj'] = '6';

    const summary = calculateSemesterSummary(CURRICULUM.s1, state, 'coef');
    expect(summary.passed).toBe(false);

    const candidateIds = summary.rattrapageCandidates.map((c) => c.subjectId);
    expect(candidateIds).not.toContain('s1-sub-adsa'); // Parent UE >= 10
    expect(candidateIds).not.toContain('s1-sub-ds'); // Subject >= 10
    expect(candidateIds).toContain('s1-sub-dl'); // Subject < 10 AND UE < 10
    expect(candidateIds).toContain('s1-sub-math'); // Subject < 10 AND UE < 10
  });

  it('computes exact needed-to-pass average for partially entered Semester 2 grades', () => {
    // Enter 15/20 for Applied Math 2 (3/30 = 10% of S2)
    // Remaining 90% must supply (10 - 1.5) / 0.9 = 8.5 / 0.9 = 9.4444...
    const state: GradeState = {
      assessments: {
        's2-orm-ct': '15',
        's2-orm-written': '15',
      },
      subjectOverrides: {},
      useOverride: {},
    };

    const summary = calculateSemesterSummary(CURRICULUM.s2, state, 'coef');
    expect(summary.weightedCompletion).toBeCloseTo(0.1, 6);
    expect(summary.neededToPass).toBeCloseTo(8.5 / 0.9, 5);
  });

  it('supports direct subject grade override mode', () => {
    const state: GradeState = {
      assessments: {
        's1-adsa-final': '2', // should be ignored when override is active
      },
      subjectOverrides: {
        's1-sub-adsa': '16',
      },
      useOverride: {
        's1-sub-adsa': true,
      },
    };

    const summary = calculateSemesterSummary(CURRICULUM.s1, state, 'coef');
    const progUe = summary.ueResults.find((u) => u.ue.id === 's1-ue-prog')!;
    const adsa = progUe.subjectResults.find(
      (s) => s.subject.id === 's1-sub-adsa'
    )!;
    expect(adsa.usedOverride).toBe(true);
    expect(adsa.average).toBe(16);
    expect(adsa.isComplete).toBe(true);
  });

  it('weights Mathematical Methods and Statistical Analysis as 60% Final (12/20 pts) and 40% Written (8/20 pts)', () => {
    const finalOnlyMax: GradeState = {
      assessments: {
        's1-math-ct': '20',
        's1-math-ee': '0',
      },
      subjectOverrides: {},
      useOverride: {},
    };
    const summaryFinal = calculateSemesterSummary(CURRICULUM.s1, finalOnlyMax);
    const mathUeFinal = summaryFinal.ueResults.find((u) => u.ue.id === 's1-ue-math')!;
    expect(mathUeFinal.average).toBeCloseTo(12, 6);

    const writtenOnlyMax: GradeState = {
      assessments: {
        's1-math-ct': '0',
        's1-math-ee': '20',
      },
      subjectOverrides: {},
      useOverride: {},
    };
    const summaryWritten = calculateSemesterSummary(CURRICULUM.s1, writtenOnlyMax);
    const mathUeWritten = summaryWritten.ueResults.find((u) => u.ue.id === 's1-ue-math')!;
    expect(mathUeWritten.average).toBeCloseTo(8, 6);
  });

  it('assigns official UFAZ honors standings correctly', () => {
    expect(getMention(null)).toBe('Pending');
    expect(getMention(9.99)).toBe('Not Passed');
    expect(getMention(10)).toBe('Pass');
    expect(getMention(11.99)).toBe('Pass');
    expect(getMention(12)).toBe('Good');
    expect(getMention(13.99)).toBe('Good');
    expect(getMention(14)).toBe('Very Good');
    expect(getMention(15.99)).toBe('Very Good');
    expect(getMention(16)).toBe('Excellent');
    expect(getMention(20)).toBe('Excellent');
  });
});
