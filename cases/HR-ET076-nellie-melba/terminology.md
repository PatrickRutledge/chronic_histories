# Terminology — Nellie Melba

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign and panel codes included, were looked up on December 28 and 29, 2026 (tx.fhir.org, or RxNav for RxNorm). The family relationship codes are HL7 v3 RoleCode, copied from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| T81.41XA | Infection following a procedure, superficial incisional surgical site, initial encounter |
| E11.9 | Type 2 diabetes mellitus without complications |
| R49.0 | Dysphonia |
| R20.0 | Anesthesia of skin |
| J38.3 | Other diseases of vocal cords |
| J04.0 | Acute laryngitis |

T81.41XA covers a wound infection after an operation during active treatment. The problem list keeps this one code; a claim for the later visits would use T81.41XD. Coders may add L03.211 (cellulitis of face) and B95.0 (group A streptococcus); the record gives both in text only. J38.3 is used for the granuloma, which has no code of its own. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 860975 | 24 HR metformin hydrochloride 500 MG Extended Release Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 1665050 | cefazolin 1000 MG Injection |
| 1807513 | vancomycin 1000 MG Injection |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 309114 | cephalexin 500 MG Oral Capsule |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 30088009 | Blood culture |
| 438491001 | Ultrasonography of soft tissue of craniofacial region |
| 177694006 | Incision and drainage of wound |
| 49077009 | Flexible fiberoptic laryngoscopy |
| 302415002 | Removal of suture from skin |
| 401191002 | Diabetic foot examination |
| 104182003 | Culture, acid-fast bacilli, concentration and isolation |
| 20067007 | Ocular fundus photography |
| 871553007 | Detection of SARS-CoV-2 antigen |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |

The code for the rapid nasal swab names only the COVID-19 virus; the influenza part of the test is in the text. HCPCS G0439 and G0008 and CPT 99497 and 87428 appear only as plain text. Family relationships use FTH, MTH and NSIS.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2519-7 | Lactate | Lactate [Moles/volume] in Venous blood | mmol/L |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 72514-3 | Pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult female ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. Culture results, the size of the redness, the FIB-4 score and the Mini-Cog are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2} and scores in {score}.
