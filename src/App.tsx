import { useEffect, useMemo, useRef, useState } from 'react';
import { CURRICULUM, SAMPLE_GRADES } from './data/curriculum';
import {
  calculateSemesterSummary,
  EMPTY_GRADE_STATE,
  formatGrade,
  type UEWeightMode,
} from './lib/calculator';
import {
  loadPersistedData,
  loadTheme,
  sanitizePersistedData,
  savePersistedData,
  saveTheme,
  type PersistedData,
  type ThemeMode,
} from './lib/storage';
import { RulesModal } from './components/RulesModal';
import { SummaryBanner } from './components/SummaryBanner';
import { UECard } from './components/UECard';

export function App() {
  const [data, setData] = useState<PersistedData>(() => loadPersistedData());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [collapsedUes, setCollapsedUes] = useState<Record<string, boolean>>({});
  const [rulesOpen, setRulesOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const summaryRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const semester = CURRICULUM[data.activeSemester];
  const currentGrades = data.grades[data.activeSemester];

  useEffect(() => {
    savePersistedData(data);
  }, [data]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    const el = summaryRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const summary = useMemo(
    () => calculateSemesterSummary(semester, currentGrades, data.weightMode),
    [semester, currentGrades, data.weightMode]
  );

  const rattrapageIds = useMemo(
    () => new Set(summary.rattrapageCandidates.map((c) => c.subjectId)),
    [summary.rattrapageCandidates]
  );

  const allCollapsed = semester.ues.every((ue) => Boolean(collapsedUes[ue.id]));

  function setSemester(semId: 's1' | 's2') {
    setData((prev) => ({ ...prev, activeSemester: semId }));
  }

  function setWeightMode(mode: UEWeightMode) {
    setData((prev) => ({ ...prev, weightMode: mode }));
  }

  function handleAssessmentChange(assessmentId: string, value: string) {
    setData((prev) => {
      const semId = prev.activeSemester;
      return {
        ...prev,
        grades: {
          ...prev.grades,
          [semId]: {
            ...prev.grades[semId],
            assessments: {
              ...prev.grades[semId].assessments,
              [assessmentId]: value,
            },
          },
        },
      };
    });
  }

  function handleSubjectOverrideChange(subjectId: string, value: string) {
    setData((prev) => {
      const semId = prev.activeSemester;
      return {
        ...prev,
        grades: {
          ...prev.grades,
          [semId]: {
            ...prev.grades[semId],
            subjectOverrides: {
              ...prev.grades[semId].subjectOverrides,
              [subjectId]: value,
            },
          },
        },
      };
    });
  }

  function handleToggleOverride(subjectId: string) {
    setData((prev) => {
      const semId = prev.activeSemester;
      const current = Boolean(prev.grades[semId].useOverride[subjectId]);
      return {
        ...prev,
        grades: {
          ...prev.grades,
          [semId]: {
            ...prev.grades[semId],
            useOverride: {
              ...prev.grades[semId].useOverride,
              [subjectId]: !current,
            },
          },
        },
      };
    });
  }

  function handleToggleCollapseAll() {
    const nextCollapsed: Record<string, boolean> = { ...collapsedUes };
    for (const ue of semester.ues) {
      nextCollapsed[ue.id] = !allCollapsed;
    }
    setCollapsedUes(nextCollapsed);
  }

  function handleFillSample() {
    const semId = data.activeSemester;
    setData((prev) => ({
      ...prev,
      grades: {
        ...prev.grades,
        [semId]: {
          assessments: { ...SAMPLE_GRADES[semId] },
          subjectOverrides: {},
          useOverride: {},
        },
      },
    }));
    setToast(`Loaded sample grades for ${semester.shortName}`);
  }

  function handleClearSemester() {
    const semId = data.activeSemester;
    setData((prev) => ({
      ...prev,
      grades: {
        ...prev.grades,
        [semId]: { ...EMPTY_GRADE_STATE },
      },
    }));
    setToast(`Cleared all grades for ${semester.shortName}`);
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ufaz-m1-dsai-grades-${data.activeSemester}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setToast('Exported grades backup JSON');
  }

  function handleImportJson(file: File | undefined) {
    if (!file) return;
    if (file.size > 100_000) {
      setToast('File is too large to be a valid grades backup');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as unknown;
        const clean = sanitizePersistedData(parsed);
        if (!clean) {
          setToast('Invalid grades backup file');
          return;
        }
        setData(clean);
        setToast('Imported grades backup successfully');
      } catch {
        setToast('Could not read JSON file');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              UFAZ
            </div>
            <div>
              <h1 className="brand-title">M1 Data Science & AI</h1>
              <p className="brand-sub">Semester Grade Calculator · 2026–2027</p>
            </div>
          </div>

          <div className="header-actions">
            <div className="semester-tabs" role="tablist" aria-label="Select semester">
              <button
                type="button"
                role="tab"
                aria-selected={data.activeSemester === 's1'}
                className={`tab-btn ${data.activeSemester === 's1' ? 'active' : ''}`}
                onClick={() => setSemester('s1')}
              >
                Semester 1
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={data.activeSemester === 's2'}
                className={`tab-btn ${data.activeSemester === 's2' ? 'active' : ''}`}
                onClick={() => setSemester('s2')}
              >
                Semester 2
              </button>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setRulesOpen(true)}
            >
              Rules
            </button>

            <button
              type="button"
              className="btn btn-ghost icon-only"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </div>
        </div>
      </header>

      {showStickyBar && (
        <div className="sticky-mini-bar" role="status" aria-live="polite">
          <div className="container sticky-mini-inner">
            <div className="sticky-mini-left">
              <strong>{semester.shortName}</strong>
              <span className="sticky-avg">{formatGrade(summary.average)} / 20</span>
            </div>
            <span
              className={`verdict-pill small ${
                !summary.hasAnyGrade
                  ? 'status-pending'
                  : summary.passed
                    ? 'status-pass'
                    : summary.isComplete
                      ? 'status-fail'
                      : 'status-warn'
              }`}
            >
              {!summary.hasAnyGrade
                ? 'Pending'
                : summary.passed
                  ? summary.isComplete
                    ? 'PASSED'
                    : 'ON TRACK'
                  : summary.isComplete
                    ? 'NOT PASSED'
                    : 'BELOW 10'}
            </span>
          </div>
        </div>
      )}

      <main className="container main-content">
        <div ref={summaryRef}>
          <SummaryBanner summary={summary} />
        </div>

        <section className="toolbar" aria-label="Calculator tools">
          <div className="toolbar-group">
            {data.activeSemester === 's1' && (
              <div className="weight-switch" role="group" aria-label="Unit weighting mode">
                <span className="weight-switch-label">Unit Weights:</span>
                <button
                  type="button"
                  className={`chip-btn ${data.weightMode === 'coef' ? 'active' : ''}`}
                  onClick={() => setWeightMode('coef')}
                  title="Use the exact weight column from the syllabus (Soft Skills 1 = 5, total = 29)"
                >
                  Syllabus Weight (29)
                </button>
                <button
                  type="button"
                  className={`chip-btn ${data.weightMode === 'ects' ? 'active' : ''}`}
                  onClick={() => setWeightMode('ects')}
                  title="Weight each unit by its ECTS credits (Soft Skills 1 = 6, total = 30)"
                >
                  ECTS Credits (30)
                </button>
              </div>
            )}
          </div>

          <div className="toolbar-group">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleToggleCollapseAll}
            >
              {allCollapsed ? 'Expand All' : 'Collapse All'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleFillSample}
            >
              Try Sample
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleExportJson}
            >
              Export
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={(e) => {
                handleImportJson(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleClearSemester}
            >
              Clear
            </button>
          </div>
        </section>

        <section className="ue-list" aria-label="Teaching units">
          {summary.ueResults.map((ueResult) => (
            <UECard
              key={ueResult.ue.id}
              ueResult={ueResult}
              gradeState={currentGrades}
              semesterPassed={summary.passed}
              semesterHasGrade={summary.hasAnyGrade}
              rattrapageIds={rattrapageIds}
              collapsed={Boolean(collapsedUes[ueResult.ue.id])}
              onToggleCollapse={() =>
                setCollapsedUes((prev) => ({
                  ...prev,
                  [ueResult.ue.id]: !prev[ueResult.ue.id],
                }))
              }
              onAssessmentChange={handleAssessmentChange}
              onSubjectOverrideChange={handleSubjectOverrideChange}
              onToggleOverride={handleToggleOverride}
            />
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <strong>100% Private & Client-Side:</strong> Your grades are saved only in your
            browser and never leave your device.
          </p>
          <p className="footer-muted">
            Based on the official UFAZ / University of Strasbourg 2026–2027 Study Regulations — M1
            Data Science & AI. Unofficial student tool; verify final results with the semester
            exam board.
          </p>
        </div>
      </footer>

      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
