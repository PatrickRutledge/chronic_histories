# Terminology — Immanuel Kant

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 21, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R41.3 | Other amnesia | S; linked to documented memory failure (D) |
| PRB-002, active | ICD-10-CM FY2026 | F03.A0 | Unspecified dementia, mild, without behavioral disturbance, psychotic disturbance, mood disturbance, and anxiety | S; type of dementia disputed (R) |
| PRB-003, active | ICD-10-CM FY2026 | R29.6 | Repeated falls | S; linked to a documented fall (D) |
| PRB-004, active | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S |
| PRB-005, active | ICD-10-CM FY2026 | H54.62 | Unqualified visual loss, left eye, normal vision right eye | S; left-eye sight loss documented (D) |
| PRB-006, active | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| PRB-007, active | ICD-10-CM FY2026 | R35.1 | Nocturia | S |
| PRB-008, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |
| PRB-009, resolved | ICD-10-CM FY2026 | T45.0X5A | Adverse effect of antiallergic and antiemetic drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 863664 | oxybutynin chloride 5 MG Oral Tablet |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 1043400 | acetaminophen 21.7 MG/ML / dextromethorphan hydrobromide 1 MG/ML / doxylamine succinate 0.417 MG/ML Oral Solution |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 399208008 | Plain X-ray of chest |
| 169251004 | Ultrasonography of urinary bladder |
| 816077007 | MRI of brain |
| 36228007 | Ophthalmic examination and evaluation |
| 241686001 | Dual energy X-ray absorptiometry |
| 91251008 | Physical therapy procedure |
| 713603004 | Advance care planning |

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
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 72172-0 | Total score [MoCA] | {score} | survey |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 72107-6 | Mini-Mental State Examination [MMSE] | {score} | survey |
| 72088-8 | Clinical Dementia Rating scale [CDR] | {score} | survey |
| 38263-0 | DXA Femur [T-score] Bone density | {T-score} | imaging |
| 38267-1 | DXA Lumbar spine [T-score] Bone density | {T-score} | imaging |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

The daily supplement drink is a food product and is described in text only. The Zarit Burden Interview, Functional Activities Questionnaire, 4AT, Timed Up and Go and chair stand scores are given in text.
