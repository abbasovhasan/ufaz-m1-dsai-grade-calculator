import { formatGrade, PASSING_GRADE, type SemesterSummary } from '../lib/calculator';

interface SummaryBannerProps {
  summary: SemesterSummary;
}

export function SummaryBanner({ summary }: SummaryBannerProps) {
  const {
    average,
    hasAnyGrade,
    isComplete,
    passed,
    mention,
    ectsEarned,
    semester,
    enteredCount,
    totalCount,
    weightedCompletion,
    neededToPass,
    maxPossibleAverage,
    minPossibleAverage,
    rattrapageCandidates,
  } = summary;

  let statusClass = 'status-pending';
  let statusTitle = 'Enter Your Grades';
  let statusSubtitle = 'Fill in your exam and project grades below (/20) to check your semester status.';

  if (hasAnyGrade && average !== null) {
    if (isComplete) {
      if (passed) {
        statusClass = 'status-pass';
        statusTitle = 'SEMESTER PASSED (VALIDÉ)';
        statusSubtitle = `Congratulations! Your average is ${formatGrade(average)}/20 (${mention}) — all ${semester.totalEcts} ECTS validated.`;
      } else {
        statusClass = 'status-fail';
        statusTitle = 'SEMESTER NOT PASSED (AJOURNÉ)';
        statusSubtitle = `Average is ${formatGrade(average)}/20 — ${(PASSING_GRADE - average).toFixed(2)} points below 10.00/20.`;
      }
    } else if (passed) {
      statusClass = 'status-pass';
      statusTitle = 'ON TRACK TO PASS';
      statusSubtitle = `Current average is ${formatGrade(average)}/20 (${mention}) based on ${Math.round(weightedCompletion * 100)}% of semester weight.`;
    } else {
      statusClass = 'status-warn';
      statusTitle = 'CURRENTLY BELOW 10/20';
      statusSubtitle = `Current average is ${formatGrade(average)}/20 based on ${Math.round(weightedCompletion * 100)}% of semester weight.`;
    }
  }

  let neededLabel = 'Final Result';
  let neededTone = 'neutral';
  if (neededToPass !== null) {
    if (!hasAnyGrade) {
      neededLabel = '10.00 / 20 avg';
      neededTone = 'neutral';
    } else if (neededToPass <= 0) {
      neededLabel = `Pass locked in! (min ${formatGrade(minPossibleAverage)})`;
      neededTone = 'pass';
    } else if (neededToPass > 20) {
      neededLabel = `Unreachable (max ${formatGrade(maxPossibleAverage)}/20)`;
      neededTone = 'fail';
    } else {
      neededLabel = `${formatGrade(neededToPass)} / 20 avg`;
      neededTone = neededToPass <= 12 ? 'pass' : neededToPass <= 16 ? 'warn' : 'fail';
    }
  } else if (hasAnyGrade) {
    neededLabel = passed ? 'Validated (≥ 10)' : 'Below 10.00';
    neededTone = passed ? 'pass' : 'fail';
  }

  const progressPercent = average !== null ? Math.min(100, Math.max(0, (average / 20) * 100)) : 0;

  return (
    <section className={`summary-card ${statusClass}`} aria-label="Semester grade summary">
      <div className="summary-top">
        <div className="summary-verdict">
          <span className={`verdict-pill ${statusClass}`}>{statusTitle}</span>
          <p className="summary-subtitle">{statusSubtitle}</p>
        </div>

        <div className="summary-score-box">
          <div className="score-label">Semester Average</div>
          <div className="score-value">
            <span className="score-number">{formatGrade(average)}</span>
            <span className="score-denom">/ 20</span>
          </div>
        </div>
      </div>

      <div className="grade-meter" aria-label="Average out of 20">
        <div className="grade-meter-track">
          <div
            className={`grade-meter-fill ${statusClass}`}
            style={{ width: `${progressPercent}%` }}
          />
          <div className="grade-meter-threshold" title="Passing threshold: 10.00 / 20">
            <span>10</span>
          </div>
        </div>
        <div className="grade-meter-scale">
          <span>0</span>
          <span>10 (Pass)</span>
          <span>20</span>
        </div>
      </div>

      <div className="summary-stats">
        <div className="stat-item">
          <span className="stat-label">Mention</span>
          <span className="stat-value">{mention}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">ECTS Validated</span>
          <span className="stat-value">
            {ectsEarned} / {semester.totalEcts}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Entered</span>
          <span className="stat-value">
            {enteredCount} / {totalCount}{' '}
            <span className="stat-muted">({Math.round(weightedCompletion * 100)}%)</span>
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Needed on Remaining</span>
          <span className={`stat-value tone-${neededTone}`}>{neededLabel}</span>
        </div>
      </div>

      {hasAnyGrade && !passed && rattrapageCandidates.length > 0 && (
        <div className="rattrapage-box" role="status">
          <div className="rattrapage-header">
            <strong>Rattrapage (Resit) Eligible Subjects</strong>
            <span className="rattrapage-rule">Max 2 substitution exams per semester</span>
          </div>
          <p className="rattrapage-desc">
            Per UFAZ 2026–2027 rules, when your semester average is below 10, you may retake up to{' '}
            <strong>2 subjects</strong> with a grade &lt; 10 inside a UE whose average is also &lt; 10
            (requires ≤ 25% unjustified absences):
          </p>
          <ul className="rattrapage-list">
            {rattrapageCandidates.map((item) => (
              <li key={item.subjectId}>
                <span className="rattrapage-subject">{item.subjectName}</span>
                <span className="rattrapage-meta">
                  {formatGrade(item.subjectAverage)}/20 · UE {item.ueName} (
                  {formatGrade(item.ueAverage)}/20)
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
