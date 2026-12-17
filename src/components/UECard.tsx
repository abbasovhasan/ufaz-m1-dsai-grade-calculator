import {
  CONVOCATION_LABELS,
  EVAL_NATURE_LABELS,
  type Subject,
} from '../data/curriculum';
import {
  formatGrade,
  isInvalidGradeInput,
  type GradeState,
  type SubjectResult,
  type UEResult,
} from '../lib/calculator';

interface UECardProps {
  ueResult: UEResult;
  gradeState: GradeState;
  semesterPassed: boolean;
  semesterHasGrade: boolean;
  rattrapageIds: Set<string>;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onAssessmentChange: (assessmentId: string, value: string) => void;
  onSubjectOverrideChange: (subjectId: string, value: string) => void;
  onToggleOverride: (subjectId: string) => void;
}

function formatPercent(part: number, total: number): string {
  if (total <= 0) return '0%';
  const pct = (part / total) * 100;
  return Number.isInteger(pct) ? `${pct}%` : `${pct.toFixed(1)}%`;
}

function formatOutOf20Points(part: number, total: number): string {
  if (total <= 0) return '0';
  const pts = (part / total) * 20;
  const rounded = Math.round(pts * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1);
}

function SubjectBlock({
  subjectResult,
  totalUeSubCoef,
  gradeState,
  isRattrapageEligible,
  onAssessmentChange,
  onSubjectOverrideChange,
  onToggleOverride,
}: {
  subjectResult: SubjectResult;
  totalUeSubCoef: number;
  gradeState: GradeState;
  isRattrapageEligible: boolean;
  onAssessmentChange: (assessmentId: string, value: string) => void;
  onSubjectOverrideChange: (subjectId: string, value: string) => void;
  onToggleOverride: (subjectId: string) => void;
}) {
  const { subject, average, usedOverride, passedSubject } = subjectResult;
  const totalAssessCoef = subject.assessments.reduce((s, a) => s + a.coef, 0);
  const canToggleOverride =
    !subject.directEntryOnly && subject.assessments.length > 1;

  const avgClass =
    average === null ? 'avg-empty' : passedSubject ? 'avg-pass' : 'avg-fail';

  return (
    <div className="subject-block">
      <div className="subject-header">
        <div className="subject-title-wrap">
          <div className="subject-name-row">
            <h3 className="subject-name">{subject.name}</h3>
            {isRattrapageEligible && (
              <span
                className="badge badge-rattrapage"
                title="Eligible for a retake exam if your semester average is below 10"
              >
                Retake Eligible
              </span>
            )}
          </div>
          <div className="subject-meta">
            <span>{subject.kind}</span>
            <span>·</span>
            <span>
              Weight {subject.coef} ({formatPercent(subject.coef, totalUeSubCoef)} of unit)
            </span>
          </div>
        </div>

        <div className="subject-controls">
          {canToggleOverride && (
            <button
              type="button"
              className={`mode-toggle-btn ${usedOverride ? 'active' : ''}`}
              onClick={() => onToggleOverride(subject.id)}
              title="Switch between individual exam grades and entering the final subject average directly"
            >
              {usedOverride ? 'Enter by exam' : 'Direct avg'}
            </button>
          )}
          <div className={`subject-avg ${avgClass}`}>
            {formatGrade(average)}
            <span>/20</span>
          </div>
        </div>
      </div>

      {subject.note && <p className="subject-note">{subject.note}</p>}

      {usedOverride ? (
        <div className="assessment-list">
          <div className="assessment-row override-row">
            <div className="assessment-info">
              <label
                className="assessment-label"
                htmlFor={`override-${subject.id}`}
              >
                Direct Subject Grade
              </label>
              <div className="assessment-tags">
                <span className="tag tag-accent">Manual Override (100%)</span>
              </div>
            </div>
            <GradeInput
              id={`override-${subject.id}`}
              ariaLabel={`${subject.name} direct grade out of 20`}
              value={gradeState.subjectOverrides[subject.id] ?? ''}
              onChange={(val) => onSubjectOverrideChange(subject.id, val)}
            />
          </div>
        </div>
      ) : (
        <div className="assessment-list">
          {subject.assessments.map((assessment) => {
            const rawVal = gradeState.assessments[assessment.id] ?? '';
            return (
              <div className="assessment-row" key={assessment.id}>
                <div className="assessment-info">
                  <label
                    className="assessment-label"
                    htmlFor={`assess-${assessment.id}`}
                  >
                    {assessment.label}
                  </label>
                  <div className="assessment-tags">
                    <span className="tag tag-weight">
                      {formatPercent(assessment.coef, totalAssessCoef)} (
                      {formatOutOf20Points(assessment.coef, totalAssessCoef)}/20 pts)
                    </span>
                    <span className="tag">
                      {EVAL_NATURE_LABELS[assessment.nature]}
                    </span>
                    <span className="tag">
                      {CONVOCATION_LABELS[assessment.convocation]}
                    </span>
                    {assessment.duration && (
                      <span className="tag">{assessment.duration}</span>
                    )}
                    {assessment.reportedToResit && (
                      <span
                        className="tag tag-rep"
                        title="Grade can carry over to second session if applicable"
                      >
                        Carry-over
                      </span>
                    )}
                  </div>
                </div>
                <GradeInput
                  id={`assess-${assessment.id}`}
                  ariaLabel={`${subject.name} — ${assessment.label} grade out of 20`}
                  value={rawVal}
                  onChange={(val) => onAssessmentChange(assessment.id, val)}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function GradeInput({
  id,
  ariaLabel,
  value,
  onChange,
}: {
  id: string;
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const invalid = isInvalidGradeInput(value);

  return (
    <div className="grade-input-wrap">
      <div className={`grade-input-box ${invalid ? 'is-invalid' : ''}`}>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          aria-label={ariaLabel}
          aria-invalid={invalid}
          placeholder="0–20"
          value={value}
          onChange={(e) => {
            const next = e.target.value;
            // Allow digits, dot, comma, or empty string for smooth typing
            if (/^[0-9.,]*$/.test(next) && next.length <= 6) {
              onChange(next);
            }
          }}
        />
        <span className="input-suffix">/20</span>
      </div>
      {invalid && <span className="input-error">Enter 0–20</span>}
    </div>
  );
}

export function UECard({
  ueResult,
  gradeState,
  semesterPassed,
  semesterHasGrade,
  rattrapageIds,
  collapsed,
  onToggleCollapse,
  onAssessmentChange,
  onSubjectOverrideChange,
  onToggleOverride,
}: UECardProps) {
  const { ue, effectiveWeight, average, subjectResults, validatedDirectly, compensated } =
    ueResult;

  const totalUeSubCoef = ue.subjects.reduce((s: number, sub: Subject) => s + sub.coef, 0);

  let badgeText = 'Pending';
  let badgeClass = 'badge-pending';
  if (average !== null) {
    if (validatedDirectly) {
      badgeText = 'Validated';
      badgeClass = 'badge-pass';
    } else if (compensated || (semesterPassed && semesterHasGrade)) {
      badgeText = 'Compensated';
      badgeClass = 'badge-comp';
    } else {
      badgeText = 'Below 10';
      badgeClass = 'badge-fail';
    }
  }

  return (
    <article className="ue-card">
      <button
        type="button"
        className="ue-header"
        onClick={onToggleCollapse}
        aria-expanded={!collapsed}
      >
        <div className="ue-header-left">
          <span className={`chevron ${collapsed ? 'collapsed' : ''}`} aria-hidden="true">
            ▾
          </span>
          <div>
            <div className="ue-title-row">
              <h2 className="ue-title">{ue.name}</h2>
              <span className={`badge ${badgeClass}`}>{badgeText}</span>
            </div>
            <div className="ue-meta">
              <span>{ue.ects} ECTS</span>
              <span>·</span>
              <span>Weight: {effectiveWeight}</span>
              <span>·</span>
              <span>
                {ueResult.enteredCount}/{ueResult.totalCount} entered
              </span>
            </div>
          </div>
        </div>

        <div
          className={`ue-avg ${
            average === null
              ? 'avg-empty'
              : validatedDirectly
                ? 'avg-pass'
                : compensated
                  ? 'avg-comp'
                  : 'avg-fail'
          }`}
        >
          {formatGrade(average)}
          <span>/20</span>
        </div>
      </button>

      {!collapsed && (
        <div className="ue-body">
          {ue.coefNote && <p className="ue-note">Note: {ue.coefNote}</p>}
          {subjectResults.map((sr) => (
            <SubjectBlock
              key={sr.subject.id}
              subjectResult={sr}
              totalUeSubCoef={totalUeSubCoef}
              gradeState={gradeState}
              isRattrapageEligible={rattrapageIds.has(sr.subject.id)}
              onAssessmentChange={onAssessmentChange}
              onSubjectOverrideChange={onSubjectOverrideChange}
              onToggleOverride={onToggleOverride}
            />
          ))}
        </div>
      )}
    </article>
  );
}
