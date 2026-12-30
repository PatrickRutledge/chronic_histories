# Terminology — Baldwin IV of Jerusalem

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on December 30, 2026 (tx.fhir.org or RxNav, or the dataset's own copy of earlier checks).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R20.0 | Anesthesia of skin | Pale |
| G56.31 | Lesion of radial nerve, right upper limb | Loss of feeling on the thumb side of the back of the right hand for about eight months |
| T23.261A | Burn of second degree of back of right hand, initial encounter | Small burn on the back of the right hand |
| A30.2 | Borderline tuberculoid leprosy | Hansen's disease (leprosy) |
| D59.2 | Drug-induced nonautoimmune hemolytic anemia | Mild drop in hemoglobin from dapsone |
| G56.21 | Lesion of ulnar nerve, right upper limb | Type 1 (reversal) reaction with inflammation of the right ulnar nerve at the elbow |
| Z79.52 | Long term (current) use of systemic steroids | Course of prednisone for more than three months |
| G47.00 | Insomnia, unspecified | Trouble sleeping since prednisone was started |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 197557 | dapsone 100 MG Oral Tablet | Dapsone 100 mg tablet |
| 198202 | rifampin 300 MG Oral Capsule | Rifampin 300 mg capsule |
| 312615 | prednisone 20 MG Oral Tablet | Prednisone 20 mg tablet |
| 198145 | prednisone 10 MG Oral Tablet | Prednisone 10 mg tablet |
| 312617 | prednisone 5 MG Oral Tablet | Prednisone 5 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 165 | HPV9 | HPV vaccine |
| 203 | meningococcal conjugate quadrivalent, MenACWY-TT (MCV4) | Meningococcal ACWY vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |
| 163 | meningococcal B, OMV | Meningococcal B vaccine (Bexsero) |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 87697008 | Punch biopsy of skin | Punch biopsy from the edge of the forearm patch |
| 446982000 | Assessment using Semmes-Weinstein monofilament test | Touch testing with fine nylon filaments; Hand and foot screen after six weeks of treatment; Hand and foot screen at the sick visit; Hand screen after four weeks of prednisone; Hand screen at the preventive visit; Hand screen on 10 mg of prednisone; Hand and foot screen one week after the last prednisone tablet |
| 68793005 | Serologic test | Blood sent for HIV |
| 171126009 | Tuberculosis screening | Blood test for tuberculosis infection (interferon-gamma release assay) sent |
| 36228007 | Ophthalmic examination and evaluation | Eye examination; Eye examination on prednisone |
| 84478008 | Occupational therapy | Hand therapy |
| 79321009 | Application of splint | Elbow pad for the day and a soft splint that keeps the elbow from bending at night |
| 241686001 | Dual energy X-ray absorptiometry | Bone density scan of the spine |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | Red cell size (MCV), fL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, fasting, mg/dL |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | AST, U/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 32546-4 | Glucose-6-Phosphate dehydrogenase [Enzymatic activity/mass] in Red Blood Cells | G6PD activity, U/g{Hb} |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 4537-7 | Erythrocyte [Sedimentation Rate] in Blood by Westergren method | Sedimentation rate, mm/h |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 17849-1 | Reticulocytes/Erythrocytes in Blood by Automated count | Reticulocytes (young red cells), % |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |

## Vital signs (LOINC)

| Code | Display | Use |
|---|---|---|
| 8302-2 | Body height | cm |
| 29463-7 | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | /min |
| 9279-1 | Respiratory rate | /min |
| 8310-5 | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | % |

The numb patch is coded as a symptom (R20.0) until the biopsy result, and as A30.2 from then on. The reaction is coded by the nerve it affected (G56.21). Touch testing, grip strength, the biopsy, smears and infection tests are given in text, not as coded observations.
