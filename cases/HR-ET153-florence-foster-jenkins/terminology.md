# Terminology — Florence Foster Jenkins

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Every code below was looked up on January 1, 2027: ICD-10-CM, SNOMED CT, LOINC and CVX on tx.fhir.org, RxNorm on RxNav. Displays are those the servers returned.

## Diagnoses (ICD-10-CM FY2026)

| Problem | Code | Display | Status |
|---|---|---|---|
| PRB-001 | A53.0 | Latent syphilis, unspecified as early or late | active |
| PRB-002 | R20.2 | Paresthesia of skin | resolved |
| PRB-003 | H90.3 | Sensorineural hearing loss, bilateral | active |
| PRB-004 | H93.13 | Tinnitus, bilateral | active |
| PRB-005 | L65.9 | Nonscarring hair loss, unspecified | active |
| PRB-006 | R80.9 | Proteinuria, unspecified | resolved |
| PRB-007 | G62.2 | Polyneuropathy due to other toxic agents | active |
| PRB-008 | T56.1X1A | Toxic effect of mercury and its compounds, accidental (unintentional), initial encounter | resolved |
| PRB-009 | T57.0X1A | Toxic effect of arsenic and its compounds, accidental (unintentional), initial encounter | resolved |
| PRB-010 | N30.00 | Acute cystitis without hematuria | resolved |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310431 | gabapentin 300 MG Oral Capsule |
| 808917 | fosfomycin 3000 MG Granules for Oral Solution |

## Laboratory tests and surveys (LOINC)

| Code | Display | Unit |
|---|---|---|
| 31147-2 | Reagin Ab [Titer] in Serum by RPR | {titer} |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | mg/g |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 806-0 | Leukocytes [#/volume] in Cerebrospinal Fluid by Manual count | /uL |
| 2880-3 | Protein [Mass/volume] in Cerebrospinal Fluid | mg/dL |
| 2342-4 | Glucose [Mass/volume] in Cerebrospinal Fluid | mg/dL |
| 13465-0 | Mercury/Creatinine [Mass Ratio] in Urine | ug/g |
| 5586-3 | Arsenic [Mass/volume] in Urine | ug/L |
| 96250-6 | Arsenic.inorganic+methylated [Mass/volume] in Urine | ug/L |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |

## Panels (LOINC)

| Code | Display |
|---|---|

## Vital signs (LOINC)

| Code | Display | Unit |
|---|---|---|
| 8302-2 | Body height | cm |
| 29463-7 | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | /min |
| 9279-1 | Respiratory rate | /min |
| 8310-5 | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | % |

## Procedures, visits and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 32485007 | Hospital admission |
| 84728005 | Neurological examination |
| 104334001 | Treponema pallidum antibody confirmatory test |
| 171121004 | HIV screening |
| 268400002 | 12 lead ECG |
| 8890001 | Heavy metal screen on urine |
| 21727005 | Audiometric test |
| 433236007 | Transthoracic echocardiography |
| 51110005 | Nerve conduction study |
| 277762005 | Lumbar puncture |
| 43362002 | Fitting of hearing aid |
| 91251008 | Physical therapy procedure |
| 117010004 | Urine culture |
| 271303006 | Examination of skin |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Vaccines (CVX)

| Code | Display |
|---|---|
| 43 | Hep B, adult |
| 115 | Tdap |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Family relationships (HL7 v3 RoleCode)

| Code | Display |
|---|---|
| FTH | father |
| SIS | sister |

## Notes

- The RPR titer is a number with the unit {titer}; the value is the reciprocal of the dilution.
- Arsenic belongs to ICD-10-CM T57.0, not T56; mercury is T56.1.
- A53.0 is used for reactive syphilis tests after treatment; sources.md gives the reason.
- HIV, treponemal antibody and urine culture results are positive or negative and are recorded as procedures.
- The arsenic drops and mercury ointment have no RxNorm product and are told in the text only.
