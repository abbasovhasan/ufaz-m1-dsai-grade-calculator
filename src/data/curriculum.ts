export type EvalConvocation = 'AC' | 'SC';

export type EvalNature = 'ET' | 'EO' | 'PE' | 'PR' | 'QC' | 'S' | 'A';

export interface Assessment {
  id: string;
  label: string;
  coef: number;
  convocation: EvalConvocation;
  nature: EvalNature;
  duration?: string;
  reportedToResit?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  kind: 'Matière' | 'EC';
  coef: number;
  assessments: Assessment[];
  directEntryOnly?: boolean;
}

export interface UE {
  id: string;
  name: string;
  ects: number;
  coef: number;
  subjects: Subject[];
  coefNote?: string;
}

export interface Semester {
  id: 's1' | 's2';
  shortName: string;
  name: string;
  academicYear: string;
  totalEcts: number;
  ues: UE[];
}

export const EVAL_NATURE_LABELS: Record<EvalNature, string> = {
  ET: 'Written Exam',
  EO: 'Oral Exam',
  PE: 'Written Report',
  PR: 'Project',
  QC: 'MCQ',
  S: 'Defense',
  A: 'Other',
};

export const CONVOCATION_LABELS: Record<EvalConvocation, string> = {
  AC: 'Formal (AC)',
  SC: 'Continuous (SC)',
};

export const CURRICULUM: Record<'s1' | 's2', Semester> = {
  s1: {
    id: 's1',
    shortName: 'Semester 1',
    name: 'M1 Data Sciences & AI — Semester 1',
    academicYear: '2026–2027',
    totalEcts: 30,
    ues: [
      {
        id: 's1-ue-math',
        name: 'Applied Mathematics 1',
        ects: 3,
        coef: 3,
        subjects: [
          {
            id: 's1-sub-math',
            name: 'Mathematical Methods and Statistical Analysis',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's1-math-ct',
                label: 'Contrôle terminal',
                coef: 1.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
              },
              {
                id: 's1-math-ee',
                label: 'Épreuve écrite',
                coef: 1.5,
                convocation: 'SC',
                nature: 'ET',
                duration: '1h30',
              },
            ],
          },
        ],
      },
      {
        id: 's1-ue-prog',
        name: 'Programming 1',
        ects: 9,
        coef: 9,
        subjects: [
          {
            id: 's1-sub-adsa',
            name: 'Advanced Data Structure and Algorithms',
            kind: 'EC',
            coef: 3,
            assessments: [
              {
                id: 's1-adsa-final',
                label: '1. Final exam on paper',
                coef: 0.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
              {
                id: 's1-adsa-mid',
                label: '2. Intermediate examination',
                coef: 0.3,
                convocation: 'AC',
                nature: 'ET',
              },
              {
                id: 's1-adsa-cc',
                label: '3. Contrôle continu',
                coef: 0.2,
                convocation: 'AC',
                nature: 'ET',
              },
            ],
          },
          {
            id: 's1-sub-dmml',
            name: 'Data Management for Machine Learning',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's1-dmml-report',
                label: 'Written report with presentation',
                coef: 0.5,
                convocation: 'AC',
                nature: 'A',
              },
              {
                id: 's1-dmml-exam',
                label: 'Written examination',
                coef: 0.5,
                convocation: 'AC',
                nature: 'ET',
              },
            ],
          },
          {
            id: 's1-sub-python',
            name: 'Project-mode Applied Programming in Python',
            kind: 'EC',
            coef: 3,
            assessments: [
              {
                id: 's1-python-proj',
                label: 'Mini-projet',
                coef: 1.5,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-python-hw',
                label: 'Homework returned',
                coef: 1.5,
                convocation: 'AC',
                nature: 'A',
              },
            ],
          },
        ],
      },
      {
        id: 's1-ue-imaging',
        name: 'Imaging',
        ects: 3,
        coef: 3,
        subjects: [
          {
            id: 's1-sub-img',
            name: 'Image Analysis',
            kind: 'EC',
            coef: 3,
            assessments: [
              {
                id: 's1-img-proj',
                label: 'Mini-projet',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-img-online',
                label: 'Online evaluation',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-img-ct',
                label: 'Terminal control',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
            ],
          },
        ],
      },
      {
        id: 's1-ue-ai',
        name: 'Artificial Intelligence 1',
        ects: 6,
        coef: 6,
        subjects: [
          {
            id: 's1-sub-ds',
            name: 'Introduction to Data Science',
            kind: 'EC',
            coef: 3,
            assessments: [
              {
                id: 's1-ds-final',
                label: 'Final exam',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
              {
                id: 's1-ds-mp1',
                label: 'Mini project 1',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-ds-mp2',
                label: 'Mini project 2',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
            ],
          },
          {
            id: 's1-sub-dl',
            name: 'Introduction to Deep Learning',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's1-dl-mid',
                label: 'Contrôle intermédiaire',
                coef: 1,
                convocation: 'SC',
                nature: 'ET',
                duration: '0h30',
              },
              {
                id: 's1-dl-ct',
                label: 'Contrôle Terminal',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
              },
              {
                id: 's1-dl-proj',
                label: 'Projet (2 mini-projets)',
                coef: 1,
                convocation: 'AC',
                nature: 'PR',
              },
            ],
          },
        ],
      },
      {
        id: 's1-ue-pw',
        name: 'Project Work 1',
        ects: 3,
        coef: 3,
        subjects: [
          {
            id: 's1-sub-pw1',
            name: 'Project Work 1',
            kind: 'Matière',
            coef: 4,
            directEntryOnly: true,
            assessments: [
              {
                id: 's1-pw1-grade',
                label: 'Project Work Grade',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
              },
            ],
          },
        ],
      },
      {
        id: 's1-ue-soft',
        name: 'Soft Skills 1',
        ects: 6,
        coef: 5,
        coefNote:
          'Maquette prints Coef 5 (English 3 + Comm & Mgmt 2) and ECTS 6. Use the weighting toggle above to compare.',
        subjects: [
          {
            id: 's1-sub-eng1',
            name: 'English',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's1-eng1-oral',
                label: 'Oral',
                coef: 1.25,
                convocation: 'SC',
                nature: 'EO',
                duration: '0h30',
              },
              {
                id: 's1-eng1-hw',
                label: 'Homework returned',
                coef: 0.5,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-eng1-ct',
                label: 'Terminal control',
                coef: 1.25,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
            ],
          },
          {
            id: 's1-sub-comm',
            name: 'Communication & Management',
            kind: 'Matière',
            coef: 2,
            assessments: [
              {
                id: 's1-comm-oral',
                label: 'Oral Exam',
                coef: 1,
                convocation: 'AC',
                nature: 'EO',
                duration: '0h20',
              },
            ],
          },
        ],
      },
    ],
  },
  s2: {
    id: 's2',
    shortName: 'Semester 2',
    name: 'M1 Data Sciences & AI — Semester 2',
    academicYear: '2026–2027',
    totalEcts: 30,
    ues: [
      {
        id: 's2-ue-math',
        name: 'Applied Mathematics 2',
        ects: 3,
        coef: 3,
        subjects: [
          {
            id: 's2-sub-orm',
            name: 'Operational Research and Modelling',
            kind: 'Matière',
            coef: 1,
            assessments: [
              {
                id: 's2-orm-ct',
                label: 'Terminal control',
                coef: 1.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
              {
                id: 's2-orm-written',
                label: 'Written exam',
                coef: 1.5,
                convocation: 'SC',
                nature: 'A',
                duration: '1h30',
              },
            ],
          },
        ],
      },
      {
        id: 's2-ue-ai',
        name: 'Artificial Intelligence 2',
        ects: 12,
        coef: 12,
        subjects: [
          {
            id: 's2-sub-dmp',
            name: 'Data Mining and Processing',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-dmp-tp',
                label: 'TP noté',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's2-dmp-sout',
                label: 'Soutenance de Projet',
                coef: 1,
                convocation: 'SC',
                nature: 'S',
              },
              {
                id: 's2-dmp-exam',
                label: 'Individual written examination',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
              },
            ],
          },
          {
            id: 's2-sub-mas',
            name: 'Multi-agent Systems and Collective Intelligence',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-mas-pres',
                label: 'Présentation',
                coef: 1,
                convocation: 'SC',
                nature: 'EO',
                duration: '0h30',
              },
              {
                id: 's2-mas-bib',
                label: 'Bibliographic report',
                coef: 1,
                convocation: 'SC',
                nature: 'PE',
              },
              {
                id: 's2-mas-proj',
                label: 'Projet',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
              },
            ],
          },
          {
            id: 's2-sub-mmd',
            name: 'Management and Processing of Massive Data',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-mmd-pw',
                label: 'Practical work',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
                duration: '3h00',
              },
              {
                id: 's2-mmd-mid',
                label: 'Midterm',
                coef: 1,
                convocation: 'SC',
                nature: 'QC',
                duration: '1h00',
              },
              {
                id: 's2-mmd-final',
                label: 'Final exam',
                coef: 1,
                convocation: 'AC',
                nature: 'A',
                duration: '1h30',
              },
            ],
          },
          {
            id: 's2-sub-sai',
            name: 'Symbolic AI and Explainability',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-sai-report',
                label: 'Written report',
                coef: 1,
                convocation: 'SC',
                nature: 'PE',
              },
              {
                id: 's2-sai-def',
                label: 'Defense',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
                duration: '0h30',
              },
            ],
          },
        ],
      },
      {
        id: 's2-ue-prog',
        name: 'Programming 2',
        ects: 9,
        coef: 9,
        subjects: [
          {
            id: 's2-sub-pp',
            name: 'Parallel Programming',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-pp-ct',
                label: 'Contrôle terminal',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
              {
                id: 's2-pp-online',
                label: 'Évaluation en ligne',
                coef: 1,
                convocation: 'SC',
                nature: 'ET',
                duration: '0h30',
              },
              {
                id: 's2-pp-proj',
                label: 'Mini-projet',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
            ],
          },
          {
            id: 's2-sub-meta',
            name: 'Meta-heuristic Algorithms',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-meta-oral',
                label: '2 présentations orales',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
              },
              {
                id: 's2-meta-rep',
                label: '2 rapports',
                coef: 1,
                convocation: 'SC',
                nature: 'PE',
              },
            ],
          },
          {
            id: 's2-sub-se',
            name: 'Software Engineering and Advanced Development Techniques (UFAZ)',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-se-qcm',
                label: 'QCM',
                coef: 0.2,
                convocation: 'AC',
                nature: 'QC',
              },
              {
                id: 's2-se-written',
                label: 'Épreuve écrite',
                coef: 0.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
              {
                id: 's2-se-prac',
                label: 'Évaluation pratiques',
                coef: 0.3,
                convocation: 'SC',
                nature: 'A',
                duration: '1h30',
              },
            ],
          },
        ],
      },
      {
        id: 's2-ue-pw',
        name: 'Project Work 2',
        ects: 3,
        coef: 3,
        subjects: [
          {
            id: 's2-sub-pw2',
            name: 'Project work 2',
            kind: 'Matière',
            coef: 3,
            directEntryOnly: true,
            assessments: [
              {
                id: 's2-pw2-grade',
                label: 'Project Work Grade',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
              },
            ],
          },
        ],
      },
      {
        id: 's2-ue-soft',
        name: 'Soft Skills 2',
        ects: 3,
        coef: 3,
        subjects: [
          {
            id: 's2-sub-eng2',
            name: 'English 2',
            kind: 'Matière',
            coef: 3,
            assessments: [
              {
                id: 's2-eng2-ct',
                label: 'Terminal control',
                coef: 1.25,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
              {
                id: 's2-eng2-hw',
                label: 'Homework returned',
                coef: 0.25,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's2-eng2-oral',
                label: 'Oral',
                coef: 1.25,
                convocation: 'SC',
                nature: 'EO',
                duration: '0h30',
              },
            ],
          },
        ],
      },
    ],
  },
};

export const SAMPLE_GRADES: Record<'s1' | 's2', Record<string, string>> = {
  s1: {
    's1-math-ct': '11',
    's1-math-ee': '12.5',
    's1-adsa-final': '10.5',
    's1-adsa-mid': '13',
    's1-adsa-cc': '15',
    's1-dmml-report': '14',
    's1-dmml-exam': '11.5',
    's1-python-proj': '15',
    's1-python-hw': '14',
    's1-img-proj': '14',
    's1-img-online': '12',
    's1-img-ct': '9.5',
    's1-ds-final': '11',
    's1-ds-mp1': '14',
    's1-ds-mp2': '13.5',
    's1-dl-mid': '9',
    's1-dl-ct': '10',
    's1-dl-proj': '14',
    's1-pw1-grade': '15',
    's1-eng1-oral': '14',
    's1-eng1-hw': '16',
    's1-eng1-ct': '13',
    's1-comm-oral': '14.5',
  },
  s2: {
    's2-orm-ct': '11',
    's2-orm-written': '12',
    's2-dmp-tp': '14',
    's2-dmp-sout': '15',
    's2-dmp-exam': '11',
    's2-mas-pres': '13.5',
    's2-mas-bib': '14',
    's2-mas-proj': '15',
    's2-mmd-pw': '14',
    's2-mmd-mid': '12',
    's2-mmd-final': '11.5',
    's2-sai-report': '13',
    's2-sai-def': '14',
    's2-pp-ct': '10',
    's2-pp-online': '12.5',
    's2-pp-proj': '14',
    's2-meta-oral': '13',
    's2-meta-rep': '14',
    's2-se-qcm': '14',
    's2-se-written': '11.5',
    's2-se-prac': '15',
    's2-pw2-grade': '15',
    's2-eng2-ct': '13.5',
    's2-eng2-hw': '16',
    's2-eng2-oral': '14.5',
  },
};
