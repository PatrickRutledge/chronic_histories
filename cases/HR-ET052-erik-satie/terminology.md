# Terminology — Erik Satie

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; anchored to accounts that he was a heavy drinker for much of his life (D, probable) |
| Finding at intake, resolved at the second visit | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Finding at intake, resolved at the six-month review | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |
| Problem recorded at intake | ICD-10-CM FY2026 | Z59.86 | Financial insecurity | S; anchored to his documented poverty (D) |
| Diagnosis at the second visit | ICD-10-CM FY2026 | K70.30 | Alcoholic cirrhosis of liver without ascites | S; sources give cirrhosis as the cause of his death the year after the episode (D, probable) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | L03.116 | Cellulitis of left lower limb | S; anchored to his documented long walks |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet (one daily) |
| 310410 | folic acid 1 MG Oral Tablet (one daily) |
| 310431 | gabapentin 300 MG Oral Capsule (built up to one three times daily from the second visit; two three times daily from six weeks) |
| 309114 | cephalexin 500 MG Oral Capsule (four times daily for five days at the sick visit) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed at the sick visit, no more than 2 g a day) |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake, six weeks, six months |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | intake, six weeks, six months |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake, sick visit |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake, six weeks, six months |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake, six weeks, six months |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake, six weeks, six months |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake, sick visit |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake, six weeks, sick visit, six months |
| 98979-8 | Glomerular filtration rate ... by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | intake, six weeks, sick visit, six months |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake, six weeks, six months |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake, six weeks, six months |
| 2324-2 | Gamma glutamyl transferase [Enzymatic activity/volume] in Serum or Plasma | intake, six weeks, six months |
| 6768-6 | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | intake, six months |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | intake, six weeks, six months |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | intake, six weeks, six months |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | intake, six weeks, six months |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | intake, six weeks |
| 2284-8 | Folate [Mass/volume] in Serum or Plasma | intake, six weeks |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | intake |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | intake (unit m[IU]/L, printed as written) |
| 74661-0 | Phosphatidylethanol [Mass/volume] in Blood | intake, six months (six-week sample not sent: deviation) |
| 1834-1 | Alpha-1-Fetoprotein [Mass/volume] in Serum or Plasma | second visit, six months |
| 77615-3 | Liver stiffness by US.transient elastography | second visit, six months |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol; triglycerides | preventive visit |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | preventive visit |
| 75626-2 | Total score [AUDIT-C] | intake |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake, six weeks, six months, preventive visit |
| 72172-0 | Total score [MoCA] | intake, six months |
| Vital signs | 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5 | every visit |

PAWSS, CIWA-Ar and the C-SSRS screener have no LOINC code used here; their scores are given in note text.

## Procedures, encounters and other codes (SNOMED CT, CVX)

| System | Code | Display | Use |
|---|---|---|---|
| SNOMED CT | 171121004 | HIV screening | intake, negative |
| SNOMED CT | 413107006 | Hepatitis C screening | intake, negative |
| SNOMED CT | 171122006 | Hepatitis B screening | intake, not infected, not immune |
| SNOMED CT | 697001 | Hepatitis A virus antibody measurement | intake, not immune |
| SNOMED CT | 45036003 | Ultrasonography of abdomen | second visit (with elastography) and six-month surveillance |
| SNOMED CT | 713603004 | Advance care planning | preventive visit |
| SNOMED CT | 716186003 | No known allergy | allergy list |
| SNOMED CT | 390906007 | Follow-up encounter | chronic-care visits |
| SNOMED CT | 185345009 | Encounter for symptom | sick visit |
| SNOMED CT | 86013001 | Periodic reevaluation and management of healthy individual | preventive visit |
| CVX | 189 | HepB-CpG | six weeks; nurse visit four weeks later |
| CVX | 52 | Hep A, adult | six weeks |
| CVX | 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | six weeks |
| CVX | 115 | Tdap | sick visit |
| CVX | 140 | Influenza, split virus, trivalent, PF | preventive visit |
| CVX | 187 | zoster recombinant | preventive visit |
| HL7 RoleCode | MTH, FTH | mother, father | family history |

All codes were checked on December 21, 2026 against tx.fhir.org (LOINC, SNOMED CT, ICD-10-CM, CVX) and RxNav (RxNorm).
