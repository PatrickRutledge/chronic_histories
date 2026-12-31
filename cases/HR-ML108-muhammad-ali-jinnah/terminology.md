# Terminology — Muhammad Ali Jinnah

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R04.2 | Hemoptysis | Cough for four months; Large bleed from the right lung |
| B90.9 | Sequelae of respiratory and unspecified tuberculosis | Scars at the top of the right lung after old tuberculosis |
| E43 | Unspecified severe protein-calorie malnutrition | Severe malnutrition |
| Z68.1 | Body mass index [BMI] 19.9 or less, adult | Severe malnutrition |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated | Nicotine dependence |
| B44.1 | Other pulmonary aspergillosis | Chronic cavitary pulmonary aspergillosis |
| J43.2 | Centrilobular emphysema | COPD with emphysema of the upper lobes |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 311204 | itraconazole 100 MG Oral Capsule | Itraconazole 100 mg capsules |
| 348506 | itraconazole 10 MG/ML Oral Solution | Itraconazole oral solution 10 mg/mL |
| 636671 | varenicline 0.5 MG Oral Tablet | Varenicline 0.5 mg tablet |
| 636676 | varenicline 1 MG Oral Tablet | Varenicline 1 mg tablet |
| 1552002 | 60 ACTUAT tiotropium 0.0025 MG/ACTUAT Inhalation Spray | Tiotropium soft-mist inhaler 2.5 mcg per puff |
| 801092 | NDA020983 60 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | Albuterol inhaler 90 mcg per puff |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal conjugate vaccine (PCV21) |
| 115 | Tdap | Tetanus |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | Respiratory syncytial virus (RSV) vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 121923003 | Measurement of Aspergillus fumigatus antibody | Blood test for antibodies (IgG) against Aspergillus fumigatus |
| 169069000 | CT of chest | CT scan of the chest with contrast; CT scan of the chest |
| 127783003 | Spirometry | Lung function test after a bronchodilator |
| 29303009 | Electrocardiographic procedure | Heart tracing (ECG) |
| 233330000 | Embolization of bronchial artery | Embolization of two arteries of the right bronchial tree |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 32185-1 | Itraconazole [Mass/volume] in Serum or Plasma --trough | Itraconazole, level before the next dose, mg/L |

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

R04.2 is used twice: for the streaks of blood before the diagnosis, and for the large bleed. The unit "ug" for the two inhalers is the UCUM form of mcg.
