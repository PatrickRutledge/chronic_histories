# Terminology — Carmen Miranda

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 23 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm), or are unchanged from the checked list of an earlier record; displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active from intake; resolved at the eight-week review | ICD-10-CM FY2026 | R07.89 | Other chest pain | S |
| Active throughout (both_with_link); a reason for the referral (rule 41) | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| Active throughout | ICD-10-CM FY2026 | E78.41 | Elevated Lipoprotein(a) | S |
| Active from intake; resolved at the eight-week review | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |
| Active throughout | ICD-10-CM FY2026 | F33.1 | Major depressive disorder, recurrent, moderate | S; her depression is documented (D) |
| Active throughout | ICD-10-CM FY2026 | Z79.899 | Other long term (current) drug therapy | S; prescribed sleeping medicines are documented (D) |
| Active throughout | ICD-10-CM FY2026 | G47.00 | Insomnia, unspecified | S |
| Active throughout | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; smoking evidence is thin |
| Recorded at the consultation visit; active | ICD-10-CM FY2026 | I25.10 | Atherosclerotic heart disease of native coronary artery without angina pectoris | S |
| Recorded at the sick visit; resolved at the next chronic care review | ICD-10-CM FY2026 | S93.402A | Sprain of unspecified ligament of left ankle, initial encounter | S; platform shoes are documented (D) |

F33.1 and the PHQ-9 of 16 require the safety assessment (SAFE-001). F17.210 is exempt from that rule.

## Medications (RxNorm)

| Code | Display | Used for |
|---|---|---|
| 884385 | dextroamphetamine sulfate 10 MG Oral Tablet | MED-001 |
| 197902 | lorazepam 2 MG Oral Tablet | MED-002 |
| 312940 | sertraline 25 MG Oral Tablet | MED-003 |
| 312941 | sertraline 50 MG Oral Tablet | MED-004 |
| 859747 | rosuvastatin calcium 10 MG Oral Tablet | MED-005 |
| 359817 | nicotine 2 MG Oral Lozenge | MED-006 |
| 312938 | sertraline 100 MG Oral Tablet | MED-007 |
| 859751 | rosuvastatin calcium 20 MG Oral Tablet | MED-008 |
| 197900 | lorazepam 0.5 MG Oral Tablet | MED-009, MED-011, MED-012, MED-013 |
| 198440 | acetaminophen 500 MG Oral Tablet | MED-010 |

## Results (LOINC)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 89579-7 | Troponin I.cardiac [Mass/volume] in Serum or Plasma by High sensitivity method | ng/L | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 43583-4 | Lipoprotein a [Moles/volume] in Serum or Plasma | nmol/L | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panels: 58410-2 CBC panel - Blood by Automated count; 24323-8 Comprehensive metabolic 2000 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.
Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).
Qualitative results and imaging findings are recorded in procedure text (rules 39 and 52).

## Procedures (SNOMED CT)

| Code | Display | Used for |
|---|---|---|
| 29303009 | Electrocardiographic procedure | PROC-001 |
| 840547006 | Assessment using Columbia-Suicide Severity Rating Scale | PROC-002 |
| 167252002 | Urine pregnancy test | PROC-003 |
| 419545005 | CT angiography of coronary artery with contrast | PROC-004 |
| 386053000 | Evaluation procedure | PROC-005 |
| 413153004 | Blood pressure recorded by patient at home | PROC-006 |
| 700152009 | Human papilloma virus screening | PROC-007 |
| 68793005 | Serologic test | PROC-008 |
| 713603004 | Advance care planning | PROC-009 |
| 71711000112103 | Occult blood detected in feces by immunoassay | PROC-011 |
| 24623002 | Screening mammography | PROC-010 |

The review of hospital records uses the general code 386053000.

## Immunizations (CVX)

| Code | Display | Given |
|---|---|---|
| 03 | MMR | IMM-001, 1986-08-20 |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | IMM-002, 2026-08-03 |
| 115 | Tdap | IMM-003, 2026-08-03 |
| 189 | HepB-CpG | IMM-004, 2026-08-31 |
| 189 | HepB-CpG | IMM-005, 2026-10-19 |
| 140 | Influenza, split virus, trivalent, PF | IMM-006, 2026-10-19 |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit at 45 (`preventive_adult`) |
| 185345009 | Encounter for symptom | Sick visit |

## Other

- Allergy: SNOMED CT 716186003 No known allergy.
- Family history relationship: HL7 v3 RoleCode NSIS natural sister.
- Units: UCUM throughout. Tablet doses are written as counts of the coded product (unit 1).
