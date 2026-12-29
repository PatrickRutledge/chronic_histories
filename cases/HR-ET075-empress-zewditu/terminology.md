# Terminology — Empress Zewditu

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S; Synthetic diagnosis. Diabetes is reported in accounts of her death, but its type and start are not known, and this record does not settle them. |
| PRB-002, resolved | ICD-10-CM FY2026 | R63.1 | Polydipsia | S; Synthetic symptoms. |
| PRB-002, resolved | ICD-10-CM FY2026 | R35.89 | Other polyuria | S; Synthetic symptoms. |
| PRB-002, resolved | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S; Synthetic symptoms. |
| PRB-003, active | ICD-10-CM FY2026 | Z91.89 | Other specified personal risk factors, not elsewhere classified | S; Fasting and prayer in her later years are documented; the modern fasting pattern is synthetic. |
| PRB-004, resolved | ICD-10-CM FY2026 | U07.1 | COVID-19 | S; Synthetic illness. It says nothing about the fever named in accounts of her death. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet |
| 665033 | sitagliptin 100 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 2587898 | {20 (nirmatrelvir 150 MG Oral Tablet) / 10 (ritonavir 100 MG Oral Tablet) } Pack |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 155 | Influenza, recombinant, trivalent, PF |
| 189 | HepB-CpG |
| 187 | zoster recombinant |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 82078001 | Collection of blood specimen for laboratory |
| 401191002 | Diabetic foot examination |
| 134395001 | Diabetic retinopathy screening |
| 6143009 | Diabetic education |
| 871553007 | Detection of SARS-CoV-2 antigen |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 171126009 | Tuberculosis screening |
| 700152009 | Human papilloma virus screening |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |
| 24623002 | Screening mammography |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma |
| 6873-4 | Beta hydroxybutyrate [Moles/volume] in Serum or Plasma |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma |
| 1558-6 | Fasting glucose [Mass/volume] in Serum or Plasma |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 8302-2 | Body height |
| 29463-7 | Body weight |
| 39156-5 | Body mass index (BMI) [Ratio] |
| 8480-6 | Systolic blood pressure |
| 8462-4 | Diastolic blood pressure |
| 8867-4 | Heart rate |
| 9279-1 | Respiratory rate |
| 8310-5 | Body temperature |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry |

## Notes

- E11.65 is used from the diagnosis on; E11.9 was checked and is not used.
- Z91.89 is used for fasting with diabetes, because no code for religious fasting was found.
- The fasting risk score, the GAD antibody result and FIB-4 are given in note text only.
- Tests with a positive or negative result are recorded as procedures or in note text.
