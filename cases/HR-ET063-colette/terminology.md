# Terminology — Colette

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 23, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | M16.0 | Bilateral primary osteoarthritis of hip | S; hip arthritis documented (D); side and grade synthetic |
| PRB-002, resolved | ICD-10-CM FY2026 | R26.2 | Difficulty in walking, not elsewhere classified | S; ten steps and cane documented (D); fall synthetic |
| PRB-002, resolved | ICD-10-CM FY2026 | Z91.81 | History of falling | S; ten steps and cane documented (D); fall synthetic |
| PRB-003, active | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| PRB-004, resolved | ICD-10-CM FY2026 | R94.4 | Abnormal results of kidney function studies | S |
| PRB-004, resolved | ICD-10-CM FY2026 | T39.315A | Adverse effect of propionic acid derivatives, initial encounter | S |
| PRB-005, resolved | ICD-10-CM FY2026 | E66.811 | Obesity, class 1 | S; a reviewer's description only (D, probable); measurements synthetic |
| PRB-006, active | ICD-10-CM FY2026 | Z96.641 | Presence of right artificial hip joint | S |
| PRB-007, resolved | ICD-10-CM FY2026 | R60.0 | Localized edema | S |
| PRB-008, resolved | ICD-10-CM FY2026 | D62 | Acute posthemorrhagic anemia | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 1114198 | rivaroxaban 10 MG Oral Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 135 | Influenza, high-dose, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 783628002 | Plain X-ray of hip |
| 268400002 | 12 lead ECG |
| 410158009 | Physical therapy assessment |
| 312681000 | Bone density scan |
| 443435007 | Total replacement of right hip joint |
| 312725000 | Duplex ultrasonography of veins of lower limb |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 281038008 | Geriatric annual health check |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | mg/g | laboratory |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} | survey |
| 82323-7 | Total interval score [HOOSJR] | {score} | survey |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 38263-0 | DXA Femur [T-score] Bone density | {T-score} | imaging |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 72233-0 | Total score [Mini-Cog] | {score} | survey |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |

X-ray, electrocardiogram, ultrasound and stool test results are recorded with the procedures. Timed Up and Go times are given in text: no LOINC code for the result was found. The spine value of the bone density scan is described, not coded, because worn joints make it unreliable. The implant is recorded by the operation and by Z96.641.
