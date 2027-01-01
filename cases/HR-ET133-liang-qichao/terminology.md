# Terminology — Liang Qichao

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav), the vital-sign codes included.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R31.0 | Gross hematuria |
| R93.421 | Abnormal radiologic findings on diagnostic imaging of right kidney |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| D17.71 | Benign lipomatous neoplasm of kidney |
| N40.0 | Benign prostatic hyperplasia without lower urinary tract symptoms |
| R33.8 | Other retention of urine |
| N42.1 | Congestion and hemorrhage of prostate |
| F17.211 | Nicotine dependence, cigarettes, in remission |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 359817 | nicotine 2 MG Oral Lozenge |
| 310346 | finasteride 5 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 189 | HepB-CpG |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 16310003 | Ultrasonography |
| 127800008 | Microscopic urinalysis |
| 5880005 | Physical examination |
| 440494008 | CT of urinary tract with contrast |
| 142505009 | Cystoscopy |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |
| 169251004 | Ultrasonography of urinary bladder |
| 1255195003 | Urethral irrigation of urinary bladder via catheter |
| 361259002 | Cystoscopy and cystodiathermy |

Scan reports, cystoscopy and negative tests are recorded as procedures.

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 98979-8 | eGFR | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | `mL/min/{1.73_m2}` |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | `g/dL` |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | `10*3/uL` |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | `10*3/uL` |
| 13945-1 | Red cells in the urine | Erythrocytes [#/area] in Urine sediment by Microscopy high power field | `/[HPF]` |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | `mg/g` |
| 80976-4 | Prostate symptom score (IPSS) | International Prostate Symptom Score [IPSS] | `{score}` |
| 2857-1 | PSA | Prostate specific Ag [Mass/volume] in Serum or Plasma | `ng/mL` |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | `%` |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | `{score}` |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | `{score}` |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | `ng/mL` |
| 58410-2 | Blood count panel | CBC panel - Blood by Automated count |  |
| 8302-2 | Body height | Body height | `cm` |
| 29463-7 | Body weight | Body weight | `kg` |
| 39156-5 | Body mass index (BMI) [Ratio] | Body mass index (BMI) [Ratio] | `kg/m2` |
| 8480-6 | Systolic blood pressure | Systolic blood pressure | `mm[Hg]` |
| 8462-4 | Diastolic blood pressure | Diastolic blood pressure | `mm[Hg]` |
| 8867-4 | Heart rate | Heart rate | `/min` |
| 9279-1 | Respiratory rate | Respiratory rate | `/min` |
| 8310-5 | Body temperature | Body temperature | `Cel` |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | Oxygen saturation in Arterial blood by Pulse oximetry | `%` |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
