# Terminology — Tarsila do Amaral

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | G82.21 | Paraplegia, complete | S; linked to her documented paraplegia after spinal surgery (D) |
| Known at intake | ICD-10-CM FY2026 | N31.9 | Neuromuscular dysfunction of bladder, unspecified | S |
| Known at intake | ICD-10-CM FY2026 | K59.2 | Neurogenic bowel, not elsewhere classified | S |
| Presenting problem; resolved at the six-week review | ICD-10-CM FY2026 | L89.312 | Pressure ulcer of right buttock, stage 2 | S |
| Known at intake | ICD-10-CM FY2026 | M75.41 | Impingement syndrome of right shoulder | S |
| Found at intake; resolved at the six-week review | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| Recorded at the consultation | ICD-10-CM FY2026 | M81.8 | Other osteoporosis without current pathological fracture | S |
| Recorded at the sick visit; resolved at the three-month review | ICD-10-CM FY2026 | T83.510A | Infection and inflammatory reaction due to cystostomy catheter, initial encounter | S |

No behavioral-health code is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312935 | sennosides, USP 8.6 MG Oral Tablet |
| 198509 | bisacodyl 10 MG Rectal Suppository |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 804146 | cholecalciferol 0.05 MG Oral Capsule |
| 1300791 | 24 HR mirabegron 25 MG Extended Release Oral Tablet |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel (as needed) |
| 705824 | 100 ML zoledronic acid 0.05 MG/ML Injection |
| 309078 | cefpodoxime 200 MG Oral Tablet (seven days) |

The bisacodyl 10 mg rectal suppository of her bowel program is two medication entries with the rectal route (SNOMED CT 37161004, NCI Thesaurus C38295): every other morning before intake (MED-002) and every morning from intake (MED-003). RxNorm 198509 was rechecked with RxNav on 18 December 2026.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0 | Sodium, potassium, glucose, calcium, creatinine | mmol/L, mg/dL | laboratory |
| 33863-2, 50210-4 | Cystatin C and cystatin C-based eGFR | mg/L, mL/min/{1.73_m2} | laboratory |
| 1751-7, 6768-6, 2777-1, 19123-9 | Albumin, alkaline phosphatase, phosphate, magnesium | g/dL, U/L, mg/dL | laboratory |
| 62292-8, 2731-8 | 25-hydroxyvitamin D, intact parathyroid hormone | ng/mL, pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 1988-5 | C-reactive protein | mg/L | laboratory |
| 38264-8 | DXA hip T-score (total hip) | {T-score} | imaging |
| 38265-5 | DXA radius and ulna T-score (one-third radius) | {T-score} | imaging |
| 38227-5 | Braden scale total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 verbal numeric rating | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. The neurological classification (ISNCSCI), Modified Ashworth score, pressure-mapping findings, the renal ultrasound, the urine culture and the Mini-Cog are recorded in note text or procedures. Chemistry results are not grouped under the metabolic or lipid panel organizers, whose LOINC names contain a year that the true-date step would shift.

## Procedures, immunizations, and encounter types

- Procedures (SNOMED CT): Assessment of seating needs 704137009; Bone density scan 312681000; Cystostomy and insertion of suprapubic catheter 176136000; Ultrasonography of bilateral kidneys and bladder 1334074007; Change of cystostomy tube 79165006; Urine culture 117010004; Advance care planning 713603004.
- Immunizations (CVX): Influenza, high-dose, trivalent, PF 135 (two seasons); Pneumococcal conjugate PCV20 216; RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted 303; zoster recombinant 187 (dose 1).
- Allergy: No known allergy, SNOMED CT 716186003.
- Encounter types (SNOMED CT): Follow-up encounter 390906007 (focused chronic-care visits); Encounter for symptom 185345009 (sick visit); Geriatric annual health check 281038008 (subsequent annual wellness visit).
- Family history relationship: HL7 v3 RoleCode DAUC (daughter).

All codes were checked on 17 December 2026: ICD-10-CM, SNOMED CT, LOINC, CVX and HL7 RoleCode with tx.fhir.org `CodeSystem/$lookup`, and RxNorm with RxNav (`rxcui.json` with `search=0` and `properties.json`). Displays are the exact server displays. HCPCS and CPT codes appear only as plain text in billing notes.
