# Terminology — Stephen Leacock

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | C32.0 | Malignant neoplasm of glottis | S; linked to his documented throat cancer (D), whose site and type are not recorded |
| Active problem | ICD-10-CM FY2026 | Z85.46 | Personal history of malignant neoplasm of prostate | S; linked to his documented operation for prostate cancer in 1938 (D) |
| Active problem | ICD-10-CM FY2026 | N39.3 | Stress incontinence (female) (male) | S |
| From the sick visit, resolved at the end-of-treatment review | ICD-10-CM FY2026 | B37.0 | Candidal stomatitis | S |

The cancer is staged clinically as cT1a N0 M0, stage I, by the AJCC 8th edition; the stage is given in the problem text, not as a separate code.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, from the mid-treatment review) |
| 197698 | fluconazole 100 MG Oral Tablet (14 days, 200 mg on the first day) |

Salt and baking soda mouth rinses and a plain skin moisturizer are advice, not prescribed products, and are recorded in the plan text only.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF (wellness visit) |
| 187 | zoster recombinant (dose 1, end-of-treatment review) |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | intake |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | intake |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | intake |
| 35741-8 | Prostate specific Ag [Mass/volume] in Serum or Plasma by Detection limit <= 0.01 ng/mL | intake |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake, mid-treatment and end-of-treatment reviews |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | wellness visit |
| 75626-2 | Total score [AUDIT-C] | intake |
| 72233-0 | Total score [Mini-Cog] | wellness visit |

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5). TSH is in m[IU]/L, which the notes print as mIU/L. The NCCN distress thermometer, the Voice Handicap Index-10 and Timed Up and Go have no LOINC code used here and are given in note text.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 49077009 | Flexible fiberoptic laryngoscopy (otolaryngologist, before intake) |
| 1204345008 | Microlaryngoscopy and biopsy (before intake) |
| 431326009 | CT of neck with contrast (staging, before intake) |
| 399208008 | Plain X-ray of chest (staging, before intake) |
| 715294005 | CT of neck with contrast for radiotherapy planning |
| 38104006 | External beam radiation therapy by linear accelerator (63 Gy in 28 fractions) |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |

Codes were checked on December 19, 2026, with tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm). CPT 99213 and 99497 and HCPCS G0439 appear only as plain text in billing notes.
