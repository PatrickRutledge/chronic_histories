# Terminology — Alessandro Manzoni

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | F40.01 | Agoraphobia with panic disorder | S; linked to his documented nervous crisis in a crowd, vertigo and agoraphobia, fear of fainting and need for a companion (D), and the retrospective reading of agoraphobia with panic attacks (R) |
| Presenting symptom at intake; resolved at the consultation | ICD-10-CM FY2026 | R42 | Dizziness and giddiness | S; linked to his documented vertigo and fear of fainting |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |

F40.01 codes panic disorder and agoraphobia together; DSM-5-TR lists them as two diagnoses. The F code requires the structured safety assessment.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312940 | sertraline 25 MG Oral Tablet |
| 312941 | sertraline 50 MG Oral Tablet |
| 312938 | sertraline 100 MG Oral Tablet |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet (as needed, two days) |

Oral rehydration solution at the sick visit is over the counter and recorded in text only.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8, 1742-6, 1920-8, 3094-0 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021), ALT, AST, urea nitrogen | mmol/L, mg/dL, mL/min/{1.73_m2}, U/L | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 70274-6 | GAD-7 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record. The Panic Disorder Severity Scale has no LOINC code and is recorded in note text, as are the C-SSRS screener, the Mood Disorder Questionnaire, the orthostatic vital signs, the ECGs, and the HIV, hepatitis B and hepatitis C screening tests.

## Procedures and encounters (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | ECG at intake and at the sick visit |
| 311401005 | Patient education | Explanation of panic attacks at intake |
| 228557008 | Cognitive and behavioral therapy | Written exposure hierarchy at the consultation |
| 713603004 | Advance care planning | Preventive visit |
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |
| 716186003 | No known allergy | Allergy assertion |

## Vaccines (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
