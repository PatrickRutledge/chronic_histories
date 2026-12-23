# Terminology — Alexander Pope

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 22, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | M40.14 | Other secondary kyphosis, thoracic region | S; deformity documented (D) |
| PRB-002, active | ICD-10-CM FY2026 | B90.2 | Sequelae of tuberculosis of bones and joints | S; cause retrospective (R) |
| PRB-003, resolved | ICD-10-CM FY2026 | R51.9 | Headache, unspecified | S; headache documented (D) |
| PRB-004, active | ICD-10-CM FY2026 | J96.12 | Chronic respiratory failure with hypercapnia | S |
| PRB-005, resolved | ICD-10-CM FY2026 | R29.898 | Other symptoms and signs involving the musculoskeletal system | S |
| PRB-006, active | ICD-10-CM FY2026 | M21.70 | Unequal limb length (acquired), unspecified site | S; unequal legs documented (D) |
| PRB-007, resolved | ICD-10-CM FY2026 | R76.12 | Nonspecific reaction to cell mediated immunity measurement of gamma interferon antigen response without active tuberculosis | S |
| PRB-008, resolved | ICD-10-CM FY2026 | Z22.7 | Latent tuberculosis | S |
| PRB-009, active | ICD-10-CM FY2026 | R63.6 | Underweight | S |
| PRB-010, active | ICD-10-CM FY2026 | H52.13 | Myopia, bilateral | S; near-sightedness documented (D) |
| PRB-011, resolved | ICD-10-CM FY2026 | U07.1 | COVID-19 | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 238154 | acetaminophen 325 MG / butalbital 50 MG / caffeine 40 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 198201 | rifampin 150 MG Oral Capsule |
| 2284960 | remdesivir 100 MG Injection |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 189 | HepB-CpG |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 312 | COVID-19, mRNA, LNP-S, PF, 50 mcg/0.5 mL |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 1290648007 | Plain X-ray of thoracic and lumbar spine, standing |
| 399208008 | Plain X-ray of chest |
| 127783003 | Spirometry |
| 68793005 | Serologic test |
| 401274007 | Mycobacteria microscopy, culture and sensitivities |
| 431985004 | MRI of spine with contrast |
| 60554003 | Polysomnography |
| 40701008 | Echocardiography |
| 430191008 | Management of noninvasive mechanical ventilation |
| 241686001 | Dual energy X-ray absorptiometry |
| 91251008 | Physical therapy procedure |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.83)

| Code | Display | Unit | Category |
|---|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 4537-7 | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | mm/h | laboratory |
| 88517-8 | Mycobacterium tuberculosis stimulated gamma interferon release by CD4+ and CD8+ T-cells [Units/volume] corrected for background in Blood | [IU]/mL | laboratory |
| 19870-5 | Forced vital capacity [Volume] Respiratory system | L | imaging |
| 19872-1 | FVC measured/predicted | % | imaging |
| 20150-9 | FEV1 | L | imaging |
| 19926-5 | FEV1/FVC | {ratio} | imaging |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 2019-8 | Carbon dioxide [Partial pressure] in Arterial blood | mm[Hg] | laboratory |
| 2703-7 | Oxygen [Partial pressure] in Arterial blood | mm[Hg] | laboratory |
| 1960-4 | Bicarbonate [Moles/volume] in Arterial blood | mmol/L | laboratory |
| 38263-0 | DXA Femur [T-score] Bone density | {T-score} | imaging |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 5902-2 | Prothrombin time (PT) | s | laboratory |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | {INR} | laboratory |

The side of the shorter leg is in the problem text; the unspecified-site code is used because the codes name single bones. The antigen response unit [IU]/mL prints as written. Arterial pH, the Epworth Sleepiness Scale and ventilator recordings are given in text.
