# Terminology — John Milton

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | M1A.09X1 | Idiopathic chronic gout, multiple sites, with tophus (tophi) | S; linked to his gout and chalk-stones (D and R) |
| Active problem | ICD-10-CM FY2026 | H54.0X44 | Blindness right eye category 4, blindness left eye category 4 | S; linked to his documented blindness (D) and its disputed cause (R) |
| Presenting finding, resolved at the two-week visit | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |
| Active problem | ICD-10-CM FY2026 | Z72.0 | Tobacco use | S; linked to his documented evening pipe (D) |
| From the two-week visit | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Sick visit, resolved at the twelve-week review | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312615 | prednisone 20 MG Oral Tablet (flare course at intake; standby course from the consultation) |
| 849574 | naproxen sodium 220 MG Oral Tablet (self-directed; stopped at intake) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 197319 | allopurinol 100 MG Oral Tablet (100 mg, then 200 mg daily) |
| 197320 | allopurinol 300 MG Oral Tablet |
| 197541 | colchicine 0.6 MG Oral Tablet (six months of prophylaxis) |
| 979492 | losartan potassium 50 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | intake, consultation, twelve-week review, preventive visit, six-month review |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake, sick visit |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake, consultation, sick visit, twelve-week review, six-month review |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | intake, sick visit |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | intake, sick visit |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | every visit |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | every visit |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake, sick visit |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | intake |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake, sick visit, twelve-week review, six-month review |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake, twelve-week review, six-month review |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake, twelve-week review, six-month review |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake, twelve-week review, six-month review |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | intake |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | intake |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | intake |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | intake |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | intake |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | intake |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | intake (unit m[IU]/L) |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | intake, consultation, twelve-week review, six-month review |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | preventive visit |
| 75626-2 | Total score [AUDIT-C] | intake, preventive visit |

Vital signs use the nine LOINC codes of the model records. HIV and hepatitis C screening results are qualitative and appear in text. The PREVENT and pooled-cohort risk estimates and the tophus sizes are given in text.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 32254001 | Aspiration of soft tissue of hand |
| 713027003 | Plain X-ray of hand |
| 401221002 | Ankle brachial pressure index |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

Codes were checked on December 19, 2026, with tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm). CPT 99214, 99396 and 99497 appear only as plain text in the billing notes.
