# Terminology — Aleijadinho

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 22, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays. LOINC codes for the metabolic panel, PHQ-2, PHQ-9 and AUDIT-C were first taken from earlier records of this dataset; all 18 LOINC codes were then looked up on the same server (LOINC 2.83) and match.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R20.0 | Anesthesia of skin | S; onset of an illness in 1777 documented (D) |
| PRB-002, active | ICD-10-CM FY2026 | A30.2 | Borderline tuberculoid leprosy | S; cause of the historical illness disputed (R) |
| PRB-003, active | ICD-10-CM FY2026 | G56.21 | Lesion of ulnar nerve, right upper limb | S; disease of the hands documented (D) |
| PRB-004, resolved | ICD-10-CM FY2026 | Z79.52 | Long term (current) use of systemic steroids | S |
| PRB-005, active | ICD-10-CM FY2026 | Z57.2 | Occupational exposure to dust | S; work in stone and wood documented (D) |
| PRB-006, resolved | ICD-10-CM FY2026 | R73.09 | Other abnormal glucose | S |
| PRB-007, resolved | ICD-10-CM FY2026 | S61.216A | Laceration without foreign body of right little finger without damage to nail, initial encounter | S |
| PRB-008, resolved | ICD-10-CM FY2026 | L03.011 | Cellulitis of right finger | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310431 | gabapentin 300 MG Oral Capsule |
| 198202 | rifampin 300 MG Oral Capsule |
| 311787 | moxifloxacin 400 MG Oral Tablet |
| 197984 | minocycline 100 MG Oral Capsule |
| 312615 | prednisone 20 MG Oral Tablet |
| 198145 | prednisone 10 MG Oral Tablet |
| 312617 | prednisone 5 MG Oral Tablet |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |
| 309114 | cephalexin 500 MG Oral Capsule |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 189 | HepB-CpG |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 87697008 | Punch biopsy of skin |
| 446982000 | Assessment using Semmes-Weinstein monofilament test |
| 68793005 | Serologic test |
| 399208008 | Plain X-ray of chest |
| 29303009 | Electrocardiographic procedure |
| 1354766007 | Ultrasonography of peripheral nerve |
| 51110005 | Nerve conduction study |
| 84478008 | Occupational therapy |
| 180313001 | Splinting of hand |
| 36228007 | Ophthalmic examination and evaluation |
| 241686001 | Dual energy X-ray absorptiometry |
| 1290478008 | Plain X-ray of little finger |
| 225116006 | Irrigation of wound |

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
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 32546-4 | Glucose-6-Phosphate dehydrogenase [Enzymatic activity/mass] in Red Blood Cells | U/g{Hb} | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |

No SNOMED CT procedure code was found for a slit-skin smear or an interferon-gamma release assay; both are described in the text of a related procedure. Nerve function scores, grip strength and bone density Z-scores are given in text.
