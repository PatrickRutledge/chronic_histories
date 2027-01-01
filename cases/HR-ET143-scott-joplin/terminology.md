# Terminology — Scott Joplin

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Every code below was looked up on January 1, 2027: ICD-10-CM, SNOMED CT, LOINC and CVX on tx.fhir.org, RxNorm on RxNav. Displays are those the servers returned.

## Diagnoses (ICD-10-CM FY2026)

| Problem | Code | Display | Status |
|---|---|---|---|
| PRB-001 | G31.84 | Mild cognitive impairment of uncertain or unknown etiology | resolved |
| PRB-002 | A52.17 | General paresis | active |
| PRB-003 | R47.1 | Dysarthria and anarthria | active |
| PRB-004 | R25.1 | Tremor, unspecified | active |
| PRB-005 | A04.72 | Enterocolitis due to Clostridium difficile, not specified as recurrent | resolved |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 863538 | penicillin G potassium 1000000 UNT/ML Injectable Solution |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1111106 | fidaxomicin 200 MG Oral Tablet |

## Laboratory tests and surveys (LOINC)

| Code | Display | Unit |
|---|---|---|
| 31147-2 | Reagin Ab [Titer] in Serum by RPR | {titer} |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 72172-0 | Total score [MoCA] | {score} |
| 75626-2 | Total score [AUDIT-C] | {score} |
| 806-0 | Leukocytes [#/volume] in Cerebrospinal Fluid by Manual count | /uL |
| 2880-3 | Protein [Mass/volume] in Cerebrospinal Fluid | mg/dL |
| 2342-4 | Glucose [Mass/volume] in Cerebrospinal Fluid | mg/dL |
| 31146-4 | Reagin Ab [Titer] in Cerebrospinal Fluid by VDRL | {titer} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |

## Panels (LOINC)

| Code | Display |
|---|---|
| 58410-2 | CBC panel - Blood by Automated count |
| 24323-8 | Comprehensive metabolic 2000 panel - Serum or Plasma |
| 24331-1 | Lipid 1996 panel - Serum or Plasma |

## Vital signs (LOINC)

| Code | Display | Unit |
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

## Procedures, visits and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 84728005 | Neurological examination |
| 104334001 | Treponema pallidum antibody confirmatory test |
| 171121004 | HIV screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 21727005 | Audiometric test |
| 36228007 | Ophthalmic examination and evaluation |
| 16327691000119101 | MRI of brain with contrast |
| 277762005 | Lumbar puncture |
| 32485007 | Hospital admission |
| 425196008 | Insertion of peripherally inserted central catheter |
| 433236007 | Transthoracic echocardiography |
| 5154007 | Speech therapy |
| 84478008 | Occupational therapy |
| 424606007 | Removal of peripherally inserted central catheter |
| 413047002 | Clostridium difficile toxin detection |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Vaccines (CVX)

| Code | Display |
|---|---|
| 43 | Hep B, adult |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Family relationships (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| MTH | mother |
| FTH | father |
| DAU | natural daughter |

## Notes

- Each penicillin dose of 4 million units is written as 4 mL of the 1 million units per mL solution, because units of penicillin have no plain UCUM display.
- RPR and CSF VDRL titers are numbers with the unit {titer}; the value is the reciprocal of the dilution.
- The ICD-10-CM display of A04.72 uses the older name Clostridium difficile; the notes use Clostridioides difficile.
- HIV, hepatitis, treponemal antibody and C. difficile results are positive or negative and are recorded as procedures.
