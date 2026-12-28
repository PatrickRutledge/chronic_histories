# Terminology — Gioachino Rossini

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 27, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | N35.112 | Postinfective bulbous urethral stricture, not elsewhere classified, male | S; long urethral disease documented (D); stricture is a later reading (R); measurements synthetic |
| PRB-002, active | ICD-10-CM FY2026 | F33.1 | Major depressive disorder, recurrent, moderate | S; low mood documented (D); diagnosis is a later reading (R) |
| PRB-003, resolved | ICD-10-CM FY2026 | F51.05 | Insomnia due to other mental disorder | S; sleeplessness documented in letters (D) |
| PRB-004, resolved | ICD-10-CM FY2026 | R63.4 | Abnormal weight loss | S; thinness documented (D); measurements synthetic |
| PRB-005, resolved | ICD-10-CM FY2026 | K62.5 | Hemorrhage of anus and rectum | S; bleeding hemorrhoids documented (D) |
| PRB-006, resolved | ICD-10-CM FY2026 | N39.0 | Urinary tract infection, site not specified | S |
| PRB-007, active | ICD-10-CM FY2026 | Z72.0 | Tobacco use | S; snuff documented (D) |
| PRB-008, active | ICD-10-CM FY2026 | Z82.49 | Family history of ischemic heart disease and other diseases of the circulatory system | S; mother's aneurysm documented (D) |
| PRB-009, active | ICD-10-CM FY2026 | K64.1 | Second degree hemorrhoids | S; hemorrhoids documented (D); degree synthetic |
| PRB-010, active | ICD-10-CM FY2026 | Z86.0101 | Personal history of adenomatous and serrated colon polyps | S |
| PRB-011, resolved | ICD-10-CM FY2026 | R33.8 | Other retention of urine | S |
| PRB-011, resolved | ICD-10-CM FY2026 | T45.0X5A | Adverse effect of antiallergic and antiemetic drugs, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1049630 | diphenhydramine hydrochloride 25 MG Oral Tablet |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet |
| 311725 | mirtazapine 15 MG Oral Tablet |
| 314111 | mirtazapine 30 MG Oral Tablet |
| 2713312 | acetaminophen 325 MG / dextromethorphan hydrobromide 10 MG / doxylamine succinate 6.25 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 187 | zoster recombinant |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 117010004 | Urine culture |
| 398381009 | Neisseria gonorrhoeae nucleic acid detection |
| 171121004 | HIV screening |
| 702588000 | Fluoroscopic retrograde urethrography with contrast |
| 1345060009 | Ultrasonography of kidney, ureter and urinary bladder |
| 433236007 | Transthoracic echocardiography |
| 311774002 | Colonoscopic polypectomy |
| 868185009 | Cognitive behavioral therapy for insomnia |
| 1359735004 | Ultrasonography guided incision of urinary bladder and percutaneous insertion of suprapubic catheter |
| 736511004 | Reconstruction of urethra with buccal mucosa graft |
| 713603004 | Advance care planning |
| 386745004 | Transurethral cystoscopy |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Display | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 98856-8 | US Urinary bladder Volume post void | mL | imaging |
| 80976-4 | International Prostate Symptom Score [IPSS] | {score} | survey |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 80519-2 | Maximum Urine flow by Uroflowmetry | mL/s | imaging |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2857-1 | Prostate specific Ag [Mass/volume] in Serum or Plasma | ng/mL | laboratory |

Cultures, tests for infection, X-rays, ultrasound, colonoscopy and scope results are recorded with the procedures. The C-SSRS screener and the bipolar screen are described in text.
