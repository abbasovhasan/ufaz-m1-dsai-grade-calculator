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
  kind: 'Course' | 'Module';
  coef: number;
  assessments: Assessment[];
  directEntryOnly?: boolean;
  note?: string;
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
  QC: 'Multiple Choice',
  S: 'Defense',
  A: 'Assessment',
};

export const CONVOCATION_LABELS: Record<EvalConvocation, string> = {
  AC: 'Formal Exam',
  SC: 'Continuous',
};

export const CURRICULUM: Record<'s1' | 's2', Semester> = {
  s1: {
    id: 's1',
    shortName: 'Semester 1',
    name: 'M1 Data Science & AI — Semester 1',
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
            kind: 'Course',
            coef: 3,
            note: 'Updated per professor: Final Exam counts for 60% (12/20 pts) and Written Exam counts for 40% (8/20 pts).',
            assessments: [
              {
                id: 's1-math-ct',
                label: 'Final Exam',
                coef: 1.8,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
              },
              {
                id: 's1-math-ee',
                label: 'Written Exam',
                coef: 1.2,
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
            kind: 'Module',
            coef: 3,
            assessments: [
              {
                id: 's1-adsa-final',
                label: '1. Final Exam on Paper',
                coef: 0.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
              {
                id: 's1-adsa-mid',
                label: '2. Midterm Examination',
                coef: 0.3,
                convocation: 'AC',
                nature: 'ET',
              },
              {
                id: 's1-adsa-cc',
                label: '3. Continuous Assessment',
                coef: 0.2,
                convocation: 'AC',
                nature: 'ET',
              },
            ],
          },
          {
            id: 's1-sub-dmml',
            name: 'Data Management for Machine Learning',
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's1-dmml-report',
                label: 'Written Report with Presentation',
                coef: 0.5,
                convocation: 'AC',
                nature: 'A',
              },
              {
                id: 's1-dmml-exam',
                label: 'Written Examination',
                coef: 0.5,
                convocation: 'AC',
                nature: 'ET',
              },
            ],
          },
          {
            id: 's1-sub-python',
            name: 'Project-mode Applied Programming in Python',
            kind: 'Module',
            coef: 3,
            assessments: [
              {
                id: 's1-python-proj',
                label: 'Mini-Project',
                coef: 1.5,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-python-hw',
                label: 'Submitted Homework',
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
            kind: 'Module',
            coef: 3,
            assessments: [
              {
                id: 's1-img-proj',
                label: 'Mini-Project',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-img-online',
                label: 'Online Evaluation',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-img-ct',
                label: 'Final Exam',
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
            kind: 'Module',
            coef: 3,
            assessments: [
              {
                id: 's1-ds-final',
                label: 'Final Exam',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
              {
                id: 's1-ds-mp1',
                label: 'Mini-Project 1',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-ds-mp2',
                label: 'Mini-Project 2',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
            ],
          },
          {
            id: 's1-sub-dl',
            name: 'Introduction to Deep Learning',
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's1-dl-mid',
                label: 'Midterm Exam',
                coef: 1,
                convocation: 'SC',
                nature: 'ET',
                duration: '0h30',
              },
              {
                id: 's1-dl-ct',
                label: 'Final Exam',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
              },
              {
                id: 's1-dl-proj',
                label: 'Project (2 Mini-Projects)',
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
            kind: 'Course',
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
          'Official syllabus lists Weight 5 (English 3 + Comm & Mgmt 2) and 6 ECTS. Use the weighting switch above to compare.',
        subjects: [
          {
            id: 's1-sub-eng1',
            name: 'English',
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's1-eng1-oral',
                label: 'Oral Exam',
                coef: 1.25,
                convocation: 'SC',
                nature: 'EO',
                duration: '0h30',
              },
              {
                id: 's1-eng1-hw',
                label: 'Submitted Homework',
                coef: 0.5,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's1-eng1-ct',
                label: 'Final Exam',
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
            kind: 'Course',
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
    name: 'M1 Data Science & AI — Semester 2',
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
            kind: 'Course',
            coef: 1,
            assessments: [
              {
                id: 's2-orm-ct',
                label: 'Final Exam',
                coef: 1.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
              {
                id: 's2-orm-written',
                label: 'Written Exam',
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
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-dmp-tp',
                label: 'Graded Lab Work',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's2-dmp-sout',
                label: 'Project Defense',
                coef: 1,
                convocation: 'SC',
                nature: 'S',
              },
              {
                id: 's2-dmp-exam',
                label: 'Individual Written Examination',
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
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-mas-pres',
                label: 'Presentation',
                coef: 1,
                convocation: 'SC',
                nature: 'EO',
                duration: '0h30',
              },
              {
                id: 's2-mas-bib',
                label: 'Bibliographic Report',
                coef: 1,
                convocation: 'SC',
                nature: 'PE',
              },
              {
                id: 's2-mas-proj',
                label: 'Project',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
              },
            ],
          },
          {
            id: 's2-sub-mmd',
            name: 'Management and Processing of Massive Data',
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-mmd-pw',
                label: 'Practical Work',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
                duration: '3h00',
              },
              {
                id: 's2-mmd-mid',
                label: 'Midterm Quiz',
                coef: 1,
                convocation: 'SC',
                nature: 'QC',
                duration: '1h00',
              },
              {
                id: 's2-mmd-final',
                label: 'Final Exam',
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
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-sai-report',
                label: 'Written Report',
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
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-pp-ct',
                label: 'Final Exam',
                coef: 1,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h30',
                reportedToResit: true,
              },
              {
                id: 's2-pp-online',
                label: 'Online Evaluation',
                coef: 1,
                convocation: 'SC',
                nature: 'ET',
                duration: '0h30',
              },
              {
                id: 's2-pp-proj',
                label: 'Mini-Project',
                coef: 1,
                convocation: 'SC',
                nature: 'A',
              },
            ],
          },
          {
            id: 's2-sub-meta',
            name: 'Meta-heuristic Algorithms',
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-meta-oral',
                label: '2 Oral Presentations',
                coef: 1,
                convocation: 'SC',
                nature: 'PR',
              },
              {
                id: 's2-meta-rep',
                label: '2 Reports',
                coef: 1,
                convocation: 'SC',
                nature: 'PE',
              },
            ],
          },
          {
            id: 's2-sub-se',
            name: 'Software Engineering and Advanced Development Techniques (UFAZ)',
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-se-qcm',
                label: 'Multiple Choice Quiz',
                coef: 0.2,
                convocation: 'AC',
                nature: 'QC',
              },
              {
                id: 's2-se-written',
                label: 'Written Exam',
                coef: 0.5,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
              {
                id: 's2-se-prac',
                label: 'Practical Evaluation',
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
            name: 'Project Work 2',
            kind: 'Course',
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
            kind: 'Course',
            coef: 3,
            assessments: [
              {
                id: 's2-eng2-ct',
                label: 'Final Exam',
                coef: 1.25,
                convocation: 'AC',
                nature: 'ET',
                duration: '1h00',
              },
              {
                id: 's2-eng2-hw',
                label: 'Submitted Homework',
                coef: 0.25,
                convocation: 'SC',
                nature: 'A',
              },
              {
                id: 's2-eng2-oral',
                label: 'Oral Exam',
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
