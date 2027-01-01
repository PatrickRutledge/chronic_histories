# Terminology — Edith Wharton

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on December 31, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R06.2 | Wheezing | Attacks of wheeze |
| J30.1 | Allergic rhinitis due to pollen | Hay fever in the grass season |
| J45.30 | Mild persistent asthma, uncomplicated | Asthma that began in adult life |
| J06.9 | Acute upper respiratory infection, unspecified | Common cold |
| J45.31 | Mild persistent asthma with (acute) exacerbation | Mild asthma flare with a cold in the grass season |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 2123111 | NDA020503 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler | Albuterol 90 mcg inhaler |
| 1014678 | cetirizine hydrochloride 10 MG Oral Tablet | Cetirizine 10 mg tablet |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler | Budesonide-formoterol 160/4.5 mcg inhaler |
| 1797907 | fluticasone propionate 0.05 MG/ACTUAT Metered Dose Nasal Spray | Fluticasone propionate 50 mcg nasal spray |
| 1495309 | Timothy grass pollen extract 2800 BAU Sublingual Tablet | Timothy grass pollen tablet 2800 BAU |
| 1870207 | NDA019430 0.3 ML epinephrine 1 MG/ML Auto-Injector | Epinephrine 0.3 mg auto-injector |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal conjugate vaccine (PCV21) |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine for the new season |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 127783003 | Spirometry | Spirometry before and 15 minutes after albuterol 400 mcg by spacer; Spirometry after nine weeks of treatment; Spirometry |
| 397691009 | Allergen specific IgE antibody measurement, quantitative | Blood test for allergy (specific IgE) |
| 165011001 | Bronchial provocation test | Breathing challenge with methacholine |
| 24623002 | Screening mammography | Screening mammogram |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 20157-4 | FEV1 --pre bronchodilation | FEV1 before albuterol, L |
| 19926-5 | FEV1/FVC | FEV1/FVC before albuterol, {ratio} |
| 20155-8 | FEV1 --post bronchodilation | FEV1 after albuterol, L |
| 69970-2 | FEV1/FVC --post bronchodilation | FEV1/FVC after albuterol, {ratio} |
| 96269-6 | Fractional concentration of exhaled nitric oxide | FeNO, [ppb] |
| 19935-6 | Maximum expiratory gas flow Respiratory system airway by Peak flow meter | Peak flow, L/min |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 711-2 | Eosinophils [#/volume] in Blood by Automated count | Eosinophils, 10*3/uL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, anxiety, {score} |
| 82668-5 | Total score [ACT] | Asthma Control Test, {score} |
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

The allergy test, the challenge test, the mammogram and the rapid tests for infection are given in text or as procedures, not as coded observations.
