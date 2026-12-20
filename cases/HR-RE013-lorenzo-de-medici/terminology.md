# Terminology — Lorenzo de' Medici

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | M10.09 | Idiopathic gout, multiple sites | S; linked to his documented hereditary gout from youth and his family history (D) |
| Active problem | ICD-10-CM FY2026 | R43.0 | Anosmia | S; linked to the chroniclers' report of his lack of smell (D, probable) |
| Active problem | ICD-10-CM FY2026 | E66.3 | Overweight | S |
| Active problem | ICD-10-CM FY2026 | E78.1 | Pure hyperglyceridemia | S |
| Sick visit, resolved at the sixteen-week review | ICD-10-CM FY2026 | J02.0 | Streptococcal pharyngitis | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014 | naproxen 500 MG Oral Tablet (seven-day flare course at intake; standby flare supply from the consultation) |
| 197805 | ibuprofen 400 MG Oral Tablet (self-directed; stopped at intake) |
| 197319 | allopurinol 100 MG Oral Tablet (100 mg, then 200 mg daily) |
| 197320 | allopurinol 300 MG Oral Tablet |
| 197541 | colchicine 0.6 MG Oral Tablet (six months of prophylaxis) |
| 834102 | penicillin V potassium 500 MG Oral Tablet (ten days, sick visit) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, sick visit) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG (doses 1 and 2) |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 26469-7 | Leukocytes [#/volume] in Synovial fluid | intake (unit /uL) |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | intake, consultation, seven-week review, sick visit, sixteen-week review, six-month review |
| 3086-6 | Urate [Mass/volume] in Urine | consultation (random sample) |
| 2161-8 | Creatinine [Mass/volume] in Urine | consultation (random sample) |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | intake, consultation |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake, sixteen-week review, six-month review |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake, sixteen-week review, six-month review |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake, sixteen-week review, six-month review |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | intake |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | every visit except the preventive visit |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | every visit except the preventive visit |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | intake |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | intake, seven-week review, sick visit, sixteen-week review, six-month review |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | intake, six-month review |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | intake, six-month review |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | intake, six-month review |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | intake, six-month review |
| 43583-4 | Lipoprotein a [Moles/volume] in Serum or Plasma | six-month review |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | intake |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | intake and every focused visit |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | intake, preventive visit |
| 75626-2 | Total score [AUDIT-C] | intake, preventive visit |

Vital signs use the nine LOINC codes of the model records. The fractional excretion of urate (4.2 percent), the knee fluid crystals and Gram stain, the culture, the rapid streptococcal test, and the HIV, hepatitis C and hepatitis B screening results are calculated or qualitative and appear in text or as procedures, not as numeric observations. The PREVENT risk estimate is given in text.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 281810004 | Aspiration of knee joint |
| 1356835007 | Ultrasonography of joint of foot |
| 122121004 | Streptococcus pyogenes antigen assay |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

Codes were checked on December 19, 2026, with tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm). CPT 99214, 87880 and 99395 appear only as plain text in the billing notes.
