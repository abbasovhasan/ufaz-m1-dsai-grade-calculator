import { useEffect } from 'react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export function RulesModal({ open, onClose }: RulesModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="rules-modal-title">UFAZ M1 DSAI Grading Rules (2026–2027)</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close rules dialog"
          >
            ✕
          </button>
        </div>

        <div className="modal-content">
          <section className="rule-section">
            <h3>1. Passing & Compensation</h3>
            <ul>
              <li>
                <strong>Unit Validation:</strong> Grades within a course unit compensate each
                other using their weights, with <strong>no minimum failing cutoff</strong>. A unit
                is passed at <strong>≥ 10.00 / 20</strong>.
              </li>
              <li>
                <strong>Semester Validation:</strong> All units within the same semester
                compensate each other with <strong>no minimum failing cutoff</strong>. You pass
                the semester (30 ECTS) if your weighted semester average is{' '}
                <strong>≥ 10.00 / 20</strong>.
              </li>
              <li>
                <strong>No Cross-Semester Compensation:</strong> Semester 1 and Semester 2 do{' '}
                <strong>not</strong> compensate each other. Both must be passed (60 ECTS total) to
                advance automatically to Master 2.
              </li>
            </ul>
          </section>

          <section className="rule-section">
            <h3>2. Honors Standings</h3>
            <ul>
              <li>
                <strong>10.00 – 11.99:</strong> Pass
              </li>
              <li>
                <strong>12.00 – 13.99:</strong> Good
              </li>
              <li>
                <strong>14.00 – 15.99:</strong> Very Good
              </li>
              <li>
                <strong>16.00 – 20.00:</strong> Excellent
              </li>
            </ul>
          </section>

          <section className="rule-section">
            <h3>3. Retake Exams (Substitution)</h3>
            <ul>
              <li>
                If your semester average is <strong>&lt; 10/20</strong>, you may take up to{' '}
                <strong>2 retake exams</strong> per semester.
              </li>
              <li>
                Eligible only for subjects with a grade <strong>&lt; 10</strong> inside a course
                unit whose average is also <strong>&lt; 10</strong> (from the list of courses
                opened for retakes each semester).
              </li>
              <li>
                The retake grade replaces one of your <code>&lt; 10</code> grades in that subject
                to maximize your final subject grade, but it <strong>must</strong> be used even if
                it is lower.
              </li>
            </ul>
          </section>

          <section className="rule-section">
            <h3>4. Attendance Requirement</h3>
            <p>
              At least <strong>75% attendance</strong> is mandatory across lectures, tutorials,
              and lab sessions. Exceeding <strong>25% unjustified absences</strong> results in{' '}
              <strong>0/20</strong> for the subject and disqualifies you from taking a retake exam
              in that subject.
            </p>
          </section>

          <section className="rule-section">
            <h3>5. Privacy & Disclaimer</h3>
            <p>
              This calculator is 100% static and runs entirely in your browser. Your grades are
              stored <strong>only on your own device</strong> (<code>localStorage</code>) and are
              never sent to any server. Calculations follow the official UFAZ / University of
              Strasbourg 2026–2027 Study Regulations; the official semester exam board always
              issues final results.
            </p>
          </section>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
