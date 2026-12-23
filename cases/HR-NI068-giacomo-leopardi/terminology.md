# Terminology — Giacomo Leopardi

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 23, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | M54.59 | Other low back pain | S; deformity documented (D); pain pattern synthetic |
| PRB-002, active | ICD-10-CM FY2026 | M40.204 | Unspecified kyphosis, thoracic region | S; linked to the documented curve (D); measurements synthetic |
| PRB-003, resolved | ICD-10-CM FY2026 | H20.011 | Primary iridocyclitis, right eye | S; linked to documented eye illness (D); uveitis synthetic |
| PRB-004, active | ICD-10-CM FY2026 | K59.00 | Constipation, unspecified | S; linked to the documented bowel illness (D) |
| PRB-005, resolved | ICD-10-CM FY2026 | R06.09 | Other forms of dyspnea | S |
| PRB-006, active | ICD-10-CM FY2026 | M45.0 | Ankylosing spondylitis of multiple sites in spine | S; follows a published, disputed hypothesis (R) |
| PRB-007, active | ICD-10-CM FY2026 | R94.2 | Abnormal results of pulmonary function studies | S |
| PRB-008, active | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| PRB-009, active | ICD-10-CM FY2026 | Z79.620 | Long term (current) use of immunosuppressive biologic | S |
| PRB-010, resolved | ICD-10-CM FY2026 | J20.9 | Acute bronchitis, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1376336 | prednisolone acetate 10 MG/ML Ophthalmic Suspension |
| 1298066 | cyclopentolate hydrochloride 10 MG/ML Ophthalmic Solution |
| 198014 | naproxen 500 MG Oral Tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 205323 | celecoxib 200 MG Oral Capsule |
| 2641655 | 0.4 ML adalimumab-adaz 100 MG/ML Auto-Injector |
| 801663 | cholecalciferol 0.05 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 55468007 | Ocular slit lamp examination |
| 314096001 | HLA B27 antigen screening test |
| 66902005 | Ophthalmic examination and evaluation, follow-up |
| 713021002 | Plain X-ray of pelvis |
| 1332288001 | MRI of bilateral sacroiliac joints without contrast |
| 700319007 | MRI of thoracic and lumbar spine |
| 76572000 | Measurement of lung volume |
| 399208008 | Plain X-ray of chest |
| 171126009 | Tuberculosis screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 312681000 | Bone density scan |
| 713603004 | Advance care planning |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 79892-6 | Right eye Intraocular pressure | mm[Hg] | imaging |
| 79893-4 | Left eye Intraocular pressure | mm[Hg] | imaging |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} | survey |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 38445-3 | Calprotectin [Mass/mass] in Stool | ug/g | laboratory |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 19868-9 | Forced vital capacity [Volume] Respiratory system by Spirometry | L | imaging |
| 19872-1 | FVC measured/predicted | % | imaging |
| 20150-9 | FEV1 | L | imaging |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 85394-5 | DXA Lumbar spine [Z-score] Bone density | {Z-score} | imaging |
| 80934-3 | DXA Femur [Z-score] Bone density | {Z-score} | imaging |
| 16935-9 | Hepatitis B virus surface Ab [Units/volume] in Serum | m[IU]/mL | laboratory |

Qualitative test results (HLA-B27, tuberculosis, hepatitis B and C, HIV) are recorded with the procedures.
