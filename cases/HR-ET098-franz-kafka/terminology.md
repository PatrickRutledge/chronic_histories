# Terminology — Franz Kafka

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R49.0 | Dysphonia | Hoarse voice for six weeks |
| R13.10 | Dysphagia, unspecified | Burning pain on swallowing for three weeks |
| R05.2 | Subacute cough | Cough for seven weeks |
| R63.4 | Abnormal weight loss | Weight loss of 7.4 kg |
| G47.00 | Insomnia, unspecified | Poor sleep for more than ten years |
| R51.9 | Headache, unspecified | Headaches for many years |
| A15.5 | Tuberculosis of larynx, trachea and bronchus | Tuberculosis of the larynx |
| A15.0 | Tuberculosis of lung | Tuberculosis of the lungs |
| E43 | Unspecified severe protein-calorie malnutrition | Severe undernutrition |
| J69.0 | Pneumonitis due to inhalation of food and vomit | Lung irritation after a drink went the wrong way |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 197803 | ibuprofen 20 MG/ML Oral Suspension | Ibuprofen liquid 20 mg per mL |
| 197832 | isoniazid 300 MG Oral Tablet | Isoniazid 300 mg tablet |
| 198202 | rifampin 300 MG Oral Capsule | Rifampin 300 mg capsules |
| 198181 | pyrazinamide 500 MG Oral Tablet | Pyrazinamide 500 mg tablets |
| 995607 | ethambutol hydrochloride 400 MG Oral Tablet | Ethambutol 400 mg tablets |
| 1100457 | pyridoxine hydrochloride 25 MG Oral Tablet | Vitamin B6 (pyridoxine) 25 mg tablet |
| 313323 | thiamine 100 MG Oral Tablet | Vitamin B1 (thiamine) 100 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 189 | HepB-CpG | Hepatitis B vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 7750005 | Flexible fiberoptic laryngoscopy with biopsy | Examination of the larynx through the nose |
| 241149003 | Videofluoroscopy swallow | X-ray film of swallowing |
| 49077009 | Flexible fiberoptic laryngoscopy | Examination of the larynx through the nose |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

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
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | Glucose, fasting, mg/dL |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | AST, U/L |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | Total bilirubin, mg/dL |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | Albumin, g/dL |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | Uric acid, mg/dL |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma | Phosphate, mg/dL |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | Magnesium, mg/dL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Pain on swallowing, 0 to 10, {score} |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |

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

Smears, cultures, the gene test, tissue results, X-rays, the film of swallowing and eye tests are given in text, not as coded observations.
