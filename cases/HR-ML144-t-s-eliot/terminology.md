# Terminology — T. S. Eliot

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on January 1, 2027 (tx.fhir.org or RxNav, or the dataset's own copy of earlier checks for the common laboratory and vital-sign codes).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R05.3 | Chronic cough | Cough since before Christmas |
| K40.20 | Bilateral inguinal hernia, without obstruction or gangrene, not specified as recurrent | Groin hernia on both sides |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated | Nicotine dependence |
| R06.09 | Other forms of dyspnea | Short of breath uphill and on the second flight of stairs |
| J43.2 | Centrilobular emphysema | Emphysema with narrowed airways (COPD) |
| K40.00 | Bilateral inguinal hernia, with obstruction, without gangrene, not specified as recurrent | Right groin hernia stuck outside and painful |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 801092 | NDA020983 60 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | Albuterol inhaler 90 micrograms a puff |
| 1651274 | 60 ACTUAT olodaterol 0.0025 MG/ACTUAT / tiotropium 0.0025 MG/ACTUAT Inhalation Spray | Tiotropium-olodaterol 2.5/2.5 micrograms soft-mist inhaler |
| 485032 | tiotropium 0.018 MG Inhalation Powder | Tiotropium 18 micrograms powder capsules for the HandiHaler |
| 636671 | varenicline 0.5 MG Oral Tablet | Varenicline 0.5 mg tablet |
| 636676 | varenicline 1 MG Oral Tablet | Varenicline 1 mg tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal vaccine (PCV21) |
| 115 | Tdap | Tetanus |
| 187 | zoster recombinant | Shingles vaccine |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF | RSV vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 399208008 | Plain X-ray of chest | Chest X-ray |
| 268400002 | 12 lead ECG | Electrocardiogram |
| 23426006 | Measurement of respiratory function | Breathing tests before and after an inhaler |
| 169069000 | CT of chest | CT of the chest without contrast |
| 15081005 | Pulmonary rehabilitation | Exercise program for the lungs |
| 32485007 | Hospital admission | Hospital stay of two nights for the stuck right groin hernia |
| 12646000 | Repair of incarcerated inguinal hernia | Emergency repair of the stuck right groin hernia through a cut in the groin |
| 275978004 | Screening for malignant neoplasm of colon | Stool test for hidden blood |
| 171121004 | HIV screening | HIV test |
| 413107006 | Hepatitis C screening | Hepatitis C test |
| 713603004 | Advance care planning | Advance care planning conversation |
| 771714004 | Open repair of inguinal hernia using synthetic mesh | Planned repair of the left groin hernia through a cut in the groin |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | Eosinophils, 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 69970-2 | FEV1/FVC --post bronchodilation | FEV1/FVC after the inhaler test, {ratio} |
| 20152-5 | FEV1 measured/predicted | FEV1 after the inhaler test, percent of predicted, % |
| 1825-9 | Alpha 1 antitrypsin [Mass/volume] in Serum or Plasma | Alpha-1 antitrypsin, mg/dL |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |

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

Emphysema is coded J43.2, which covers COPD with emphysema; J44 is not added. The COPD Assessment Test, the mMRC grade, gas transfer and the six-minute walk are given in text, not as coded observations.
