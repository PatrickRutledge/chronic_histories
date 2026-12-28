# Terminology — Jules Verne

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 27, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | G51.0 | Bell's palsy | S; earlier attacks documented (D); this attack synthetic |
| PRB-002, resolved | ICD-10-CM FY2026 | H02.23B | Paralytic lagophthalmos left eye, upper and lower eyelids | S |
| PRB-003, active | ICD-10-CM FY2026 | E11.9 | Type 2 diabetes mellitus without complications | S; diabetes documented later in life (D); presence at this age synthetic |
| PRB-004, active | ICD-10-CM FY2026 | S81.842S | Puncture wound with foreign body, left lower leg, sequela | S; bullet, wound and limp documented (D); examination synthetic |
| PRB-004, active | ICD-10-CM FY2026 | Z18.10 | Retained metal fragments, unspecified | S; bullet, wound and limp documented (D); examination synthetic |
| PRB-005, active | ICD-10-CM FY2026 | K30 | Functional dyspepsia | S; stomach pain documented (D); diagnosis synthetic |
| PRB-006, resolved | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S |
| PRB-006, resolved | ICD-10-CM FY2026 | T38.0X5A | Adverse effect of glucocorticoids and synthetic analogues, initial encounter | S |
| PRB-007, resolved | ICD-10-CM FY2026 | H16.212 | Exposure keratoconjunctivitis, left eye | S |
| PRB-007, resolved | ICD-10-CM FY2026 | S05.02XA | Injury of conjunctiva and corneal abrasion without foreign body, left eye, initial encounter | S |
| PRB-008, active | ICD-10-CM FY2026 | H25.11 | Age-related nuclear cataract, right eye | S; weak eyes documented by 1894 and a right cataract by 1904 (D); grade synthetic |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861004 | metformin hydrochloride 1000 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 312615 | prednisone 20 MG Oral Tablet |
| 198145 | prednisone 10 MG Oral Tablet |
| 313564 | valacyclovir 1000 MG Oral Tablet |
| 1188426 | carboxymethylcellulose sodium 5 MG/ML Ophthalmic Solution |
| 746083 | mineral oil 0.15 MG/MG / petrolatum 0.83 MG/MG Ophthalmic Ointment |
| 1654862 | 3 ML insulin isophane, human 100 UNT/ML Pen Injector |
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet |
| 310149 | erythromycin 0.005 MG/MG Ophthalmic Ointment |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 783631001 | Plain X-ray of tibia and fibula |
| 432874000 | MRI of head with contrast |
| 252577008 | Pure tone audiometry |
| 91573000 | Tympanometry testing |
| 401191002 | Diabetic foot examination |
| 401221002 | Ankle brachial pressure index |
| 392612009 | Fluorescein staining of cornea |
| 134395001 | Diabetic retinopathy screening |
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
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 77307-7 | Lead [Mass/volume] in Venous blood | ug/dL | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 72233-0 | Total score [Mini-Cog] | {score} | survey |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | mg/g | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |

House-Brackmann grades, Timed Up and Go times, FIB-4 and sight are given in text: no LOINC code was sought for them. X-ray, MRI, hearing, cornea and circulation results are recorded with the procedures. The LOINC code 5671-3 for blood lead is inactive, so the venous code 77307-7 is used.
