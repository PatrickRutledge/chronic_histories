# Terminology — John Wesley

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine, procedure and encounter codes and the main LOINC codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The vital-sign codes and some common blood test and panel codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| N43.3 | Hydrocele, unspecified |
| N40.1 | Benign prostatic hyperplasia with lower urinary tract symptoms |
| Z87.09 | Personal history of other diseases of the respiratory system |
| Z79.82 | Long term (current) use of aspirin |
| J00 | Acute nasopharyngitis [common cold] |
| R33.0 | Drug induced retention of urine |

All are synthetic modern diagnoses (S) except Z87.09, which carries his documented chest illness as history without naming a cause. N43.3 is anchored to his documented hydrocele.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1049154 | 12 HR pseudoephedrine hydrochloride 120 MG Extended Release Oral Tablet |
| 863669 | tamsulosin hydrochloride 0.4 MG Oral Capsule |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 135 | Influenza, high-dose, trivalent, PF |
| 187 | zoster recombinant |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 399208008 | Plain X-ray of chest |
| 171126009 | Tuberculosis screening |
| 1220587009 | Ultrasonography of scrotum |
| 27171005 | Urinalysis |
| 1010336006 | Right hydrocelectomy |
| 57401000087101 | Measurement of orthostatic blood pressure |
| 413107006 | Hepatitis C screening |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |
| 716186003 | No known allergy |

HCPCS and CPT codes appear only as billing text in the notes. Timed Up and Go results appear only in note text.

## Observations (LOINC)

| Code | Label | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 80976-4 | Urinary symptom score (IPSS, 0 to 35) | International Prostate Symptom Score [IPSS] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 98856-8 | Urine left after passing water (bladder scan) | US Urinary bladder Volume post void | mL |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
