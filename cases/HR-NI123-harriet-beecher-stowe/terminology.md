# Terminology — Harriet Beecher Stowe

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| F03.B18 | Unspecified dementia, moderate, with other behavioral disturbance | Moderate dementia |
| Z91.83 | Wandering in diseases classified elsewhere | Walks off alone and into other people's houses |
| G47.9 | Sleep disorder, unspecified | Awake much of the night |
| H61.23 | Impacted cerumen, bilateral | Both ears blocked by wax |
| I95.2 | Hypotension due to drugs | Blood pressure falls on standing (126 to 98 mm Hg) |
| K59.00 | Constipation, unspecified | Constipation |
| G47.23 | Circadian rhythm sleep disorder, irregular sleep wake type | Irregular sleep and waking in dementia |
| K04.7 | Periapical abscess without sinus | Tooth abscess |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 616487 | quetiapine 50 MG Oral Tablet | Quetiapine 50 mg tablet |
| 312744 | quetiapine 25 MG Oral Tablet | Quetiapine 25 mg tablet |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution | Polyethylene glycol 3350 powder |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 187 | zoster recombinant | Shingles vaccine (recombinant) |
| 115 | Tdap | Tdap vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal vaccine PCV21 |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | RSV vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | ECG at the first visit |
| 66363008 | Irrigation of ear | Wax washed out of both ears with warm water after softening drops |
| 430193006 | Medication reconciliation | Every medicine in the house looked through |
| 718855003 | Assessment of risk in home environment | Visit to the house by the occupational therapist |
| 713603004 | Advance care planning | Advance care planning conversation |
| 4525004 | Emergency department patient visit | Seen in the emergency department after she had been missing for fifty minutes at dawn |
| 282043004 | Drainage of dental abscess | Abscess at the lower left tooth opened and drained by the dentist |
| 173291009 | Simple extraction of tooth | The broken lower left tooth taken out at the same sitting |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

Family relationships (HL7 v3 RoleCode): FTH father; MTH mother; SON natural son.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count | Red cell size (MCV), fL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 72106-8 | Total score [MMSE] | MMSE, {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |

## Vital signs (LOINC)

| Code | Display | Use |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma.
