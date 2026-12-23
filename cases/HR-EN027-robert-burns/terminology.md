# Terminology — Robert Burns

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 22 December 2026 against tx.fhir.org (ICD-10-CM, SNOMED CT, CVX, RoleCode) and RxNav (RxNorm). LOINC codes and displays are those already validated in the dataset's cardiology records.

## Diagnoses (ICD-10-CM FY2026)

| Problem | Code | Display | Status at the end |
|---|---|---|---|
| PRB-001 | R50.9 | Fever, unspecified | resolved |
| PRB-002 | R01.1 | Cardiac murmur, unspecified | resolved |
| PRB-003 | R00.2 | Palpitations | active |
| PRB-004 | K04.7 | Periapical abscess without sinus | resolved |
| PRB-005 | I33.0 | Acute and subacute infective endocarditis | resolved |
| PRB-006 | I05.1 | Rheumatic mitral insufficiency | active |
| PRB-007 | D63.8 | Anemia in other chronic diseases classified elsewhere | resolved |
| PRB-008 | Z79.2 | Long term (current) use of antibiotics | active |
| PRB-009 | S39.012A | Strain of muscle, fascia and tendon of lower back, initial encounter | resolved |
| PRB-010 | Z86.79 | Personal history of other diseases of the circulatory system | active |

The organism (Streptococcus mitis group; B95.4, Other streptococcus as the cause of diseases classified elsewhere) is in the problem text, because a second code on the same problem would read as a synonym. No F code is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1665046 | ceftriaxone 2000 MG Injection |
| 731567 | 2 ML penicillin G benzathine 600000 UNT/ML Prefilled Syringe |
| 248656 | azithromycin 500 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | mm/h |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 2284-8 | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 10230-1 | Left ventricular Ejection fraction | % |
| 29436-3 | Left ventricular Internal diameter minor axis diastole by US | mm |
| 29438-9 | Left ventricular Internal diameter minor axis systole by US | mm |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL |
| 75626-2 | Total score [AUDIT-C] | {score} |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 30088009 | Blood culture |
| 433236007 | Transthoracic echocardiography |
| 105376000 | Transesophageal echocardiography |
| 425196008 | Insertion of peripherally inserted central catheter |
| 55162003 | Tooth extraction |
| 424606007 | Removal of peripherally inserted central catheter |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 189 | HepB-CpG |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | FTH, MTH, NCHILD | father, mother, natural child |
