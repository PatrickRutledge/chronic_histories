# Terminology — George Washington Carver

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav), the vital-sign codes included, except the family codes FTH, MTH and NBRO, which were carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| D51.9 | Vitamin B12 deficiency anemia, unspecified |
| G63 | Polyneuropathy in diseases classified elsewhere |
| R60.0 | Localized edema |
| Z91.81 | History of falling |
| I50.83 | High output heart failure |
| E87.6 | Hypokalemia |
| D51.0 | Vitamin B12 deficiency anemia due to intrinsic factor deficiency |
| K29.40 | Chronic atrophic gastritis without bleeding |
| D3A.092 | Benign carcinoid tumor of the stomach |
| S09.90XA | Unspecified injury of head, initial encounter |

D51.9 stands for the anemia until its cause was proved; D51.0 is pernicious anemia. G63 stands for the nerve damage in the feet. D3A.092 is used for the small grade 1 growth that was removed.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310325 | ferrous sulfate 325 MG Oral Tablet |
| 309594 | vitamin B12 1 MG/ML Injectable Solution |
| 310429 | furosemide 20 MG Oral Tablet |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 115 | Tdap |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 104130000 | Peripheral blood smear examination, light microscopy |
| 84728005 | Neurological examination |
| 29303009 | Electrocardiographic procedure |
| 71493000 | Transfusion of packed red blood cells |
| 74261006 | Intrinsic factor antibody measurement |
| 40701008 | Echocardiography |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 718855003 | Assessment of risk in home environment |
| 413107006 | Hepatitis C screening |
| 104435004 | Screening for occult blood in feces |
| 713603004 | Advance care planning |
| 303653007 | CT of head |

Positive and negative antibody tests, scans and biopsies are recorded as procedures.

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | `g/dL` |
| 787-2 | Red cell size (MCV) | MCV [Entitic mean volume] in Red Blood Cells by Automated count | `fL` |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | `10*3/uL` |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | `10*3/uL` |
| 17849-1 | Young red cells (reticulocytes) | Reticulocytes/Erythrocytes in Blood by Automated count | `%` |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | `pg/mL` |
| 2284-8 | Folate | Folate [Mass/volume] in Serum or Plasma | `ng/mL` |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | `ng/mL` |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 98979-8 | eGFR | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | `mL/min/{1.73_m2}` |
| 1742-6 | ALT (liver) | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | `U/L` |
| 3016-3 | TSH (thyroid) | Thyrotropin [Units/volume] in Serum or Plasma | `u[IU]/mL` |
| 30934-4 | BNP (strain on the heart) | Natriuretic peptide B [Mass/volume] in Serum or Plasma | `pg/mL` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
| 13964-2 | Methylmalonic acid | Methylmalonate [Moles/volume] in Serum or Plasma | `umol/L` |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | `{score}` |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | `{score}` |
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
| 281038008 | Geriatric annual health check |
