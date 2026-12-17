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
                <strong>UE Validation:</strong> Grades within a UE compensate each other using
                their coefficients, with <strong>no eliminatory grade</strong>. A UE is validated
                at <strong>≥ 10.00 / 20</strong>.
              </li>
              <li>
                <strong>Semester Validation:</strong> All UEs within the same semester compensate
                each other with <strong>no eliminatory grade</strong>. You pass the semester (30
                ECTS) if your weighted semester average is <strong>≥ 10.00 / 20</strong>.
              </li>
              <li>
                <strong>No Cross-Semester Compensation:</strong> Semester 1 and Semester 2 do{' '}
                <strong>not</strong> compensate each other. Both must be validated (60 ECTS total)
                to advance by right to M2.
              </li>
            </ul>
          </section>

          <section className="rule-section">
            <h3>2. Mentions (Honors)</h3>
            <ul>
              <li>
                <strong>10.00 – 11.99:</strong> Passable
              </li>
              <li>
                <strong>12.00 – 13.99:</strong> Assez Bien
              </li>
              <li>
                <strong>14.00 – 15.99:</strong> Bien
              </li>
              <li>
                <strong>16.00 – 20.00:</strong> Très Bien
              </li>
            </ul>
          </section>

          <section className="rule-section">
            <h3>3. Rattrapage (Substitution Exams)</h3>
            <ul>
              <li>
                If your semester average is <strong>&lt; 10/20</strong>, you may take up to{' '}
                <strong>2 substitution exams</strong> per semester.
              </li>
              <li>
                Eligible only for subjects with a grade <strong>&lt; 10</strong> that belong to a
                UE with an average <strong>&lt; 10</strong> (subject to the official list opened
                for rattrapage each semester).
              </li>
              <li>
                The resit grade replaces one of the <code>&lt; 10</code> grades in that subject to
                maximize your final subject grade, but it <strong>must</strong> be used even if
                lower.
              </li>
            </ul>
          </section>

          <section className="rule-section">
            <h3>4. Attendance Requirement</h3>
            <p>
              At least <strong>75% attendance</strong> is mandatory across lectures (CM), TD, and
              TP. Exceeding <strong>25% unjustified absences</strong> results in <strong>0/20</strong>{' '}
              for the subject and disqualifies you from rattrapage in that subject.
            </p>
          </section>

          <section className="rule-section">
            <h3>5. Privacy & Disclaimer</h3>
            <p>
              This calculator is 100% static and client-side. Your grades are stored{' '}
              <strong>only in your own browser</strong> (<code>localStorage</code>) and are never
              sent to any server. Calculations are based on the official Université de Strasbourg /
              UFAZ <em>Règlement des études et de la scolarité 2026–2027</em> (validé en CFVU le
              02/09/2026); the sovereign semester jury always issues final official results.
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
