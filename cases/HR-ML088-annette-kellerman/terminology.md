# Terminology — Annette Kellerman

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine, procedure and encounter codes and the main LOINC codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The vital-sign codes and some common blood test and panel codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| M80.08XA | Age-related osteoporosis with current pathological fracture, vertebra(e), initial encounter for fracture |
| R29.898 | Other symptoms and signs involving the musculoskeletal system |
| Z87.39 | Personal history of other diseases of the musculoskeletal system and connective tissue |
| E55.9 | Vitamin D deficiency, unspecified |
| E53.8 | Deficiency of other specified B group vitamins |
| M17.0 | Bilateral primary osteoarthritis of knee |
| H60.331 | Swimmer's ear, right ear |

All are synthetic modern diagnoses (S) except Z87.39, which carries her documented childhood illness as history without naming a cause.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel |
| 801663 | cholecalciferol 0.05 MG Oral Tablet |
| 309593 | vitamin B12 1 MG Oral Tablet |
| 282465 | calcium carbonate 1250 MG Oral Tablet |
| 705824 | 100 ML zoledronic acid 0.05 MG/ML Injection |
| 242446 | ofloxacin 3 MG/ML Otic Solution |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 135 | Influenza, high-dose, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 444634007 | Plain X-ray of thoracic and lumbar spine |
| 4903000 | Serum protein electrophoresis |
| 703491009 | Tissue transglutaminase IgA antibody |
| 312681000 | Bone density scan |
| 34043003 | Dental consultation and report |
| 14152002 | Intravenous infusion |
| 413107006 | Hepatitis C screening |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |
| 24623002 | Screening mammography |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |
| 716186003 | No known allergy |

HCPCS and CPT codes appear only as billing text in the notes. KOOS, JR and Timed Up and Go results appear only in note text.

## Observations (LOINC)

| Code | Label | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 17861-6 | Calcium | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 2777-1 | Phosphate | Phosphate [Mass/volume] in Serum or Plasma | mg/dL |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 1989-3 | 25-hydroxyvitamin D | 25-hydroxyvitamin D3 [Mass/volume] in Serum or Plasma | ng/mL |
| 2731-8 | Parathyroid hormone | Parathyrin.intact [Mass/volume] in Serum or Plasma | pg/mL |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 13964-2 | Methylmalonic acid | Methylmalonate [Moles/volume] in Serum or Plasma | umol/L |
| 2284-8 | Folate | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 2157-6 | Creatine kinase | Creatine kinase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 30341-2 | ESR | Erythrocyte [Sedimentation Rate] in Blood | mm/h |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 38263-0 | Femoral neck T-score (DXA) | DXA Femur [T-score] Bone density | {T-score} |
| 38264-8 | Total hip T-score (DXA) | DXA Hip [T-score] Bone density | {T-score} |
| 38267-1 | Lumbar spine T-score (DXA, L2 to L4) | DXA Lumbar spine [T-score] Bone density | {T-score} |
| 41171-0 | CTX (bone breakdown marker) | Collagen crosslinked C-telopeptide [Mass/volume] in Serum or Plasma | pg/mL |
| 6874-2 | 24-hour urine calcium | Calcium [Mass/time] in 24 hour Urine | mg/(24.h) |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
