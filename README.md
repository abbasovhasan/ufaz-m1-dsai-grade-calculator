# UFAZ M1 Data Science & AI — Grade Calculator (2026–2027)

A free, public, privacy-first web calculator for **UFAZ Master 1 Informatique — Data Sciences and Artificial Intelligence (2026–2027)** students to track their grades and check whether they pass Semester 1 or Semester 2.

**Live Website:** https://abbasovhasan.github.io/ufaz-m1-dsai-grade-calculator/

## Features

- **Official 2026–2027 Curriculum:** Includes all UEs, subjects (Matières / ECs), ECTS, and assessment coefficients for both **Semester 1** and **Semester 2** based on the Université de Strasbourg / UFAZ *Règlement des études et de la scolarité (validé en CFVU le 02/09/2026)*.
- **Automatic Compensation & Verdict:** Computes weighted averages out of `/20` with full intra-UE and intra-semester compensation (no eliminatory grade), official mentions (*Passable*, *Assez Bien*, *Bien*, *Très Bien*), and validated ECTS.
- **"Needed to Pass" Helper:** Enter partial grades mid-semester to see the exact average needed on your remaining exams/projects to reach `10.00/20`.
- **Rattrapage Eligibility Helper:** When the semester average is below `10/20`, automatically highlights subjects eligible for the up-to-2 substitution exams (subject `< 10` inside a UE `< 10`).
- **Direct Subject Override:** Optionally enter a final subject average directly instead of individual exam grades.
- **100% Private & Secure:** Pure static client-side app with zero backend, zero API keys, and zero trackers. All grades stay strictly in your own browser (`localStorage`), with optional local JSON export/import.

## Local Development

```bash
npm install
npm test        # Run grading engine unit tests
npm run dev     # Start local dev server
npm run build   # Type-check and build static site into dist/
```

## Disclaimer

This is an unofficial student tool built from the official 2026–2027 syllabus regulation. Final validation and grades are always issued by the sovereign UFAZ / Université de Strasbourg semester jury.
