# Terminology — Princess Alice of the United Kingdom

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All codes below were looked up on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| J03.90 | Acute tonsillitis, unspecified | Sore throat with a firm grey coating on both tonsils and the edge of the uvula |
| Z28.39 | Other underimmunization status | No written proof of vaccination against diphtheria |
| Z20.818 | Contact with and (suspected) exposure to other bacterial communicable diseases | No written proof of vaccination against diphtheria |
| R53.83 | Other fatigue | Tiredness after years of too much work and too little sleep |
| A36.0 | Pharyngeal diphtheria | Diphtheria of the tonsils and throat |
| A36.83 | Diphtheritic polyneuritis | Nerve damage after diphtheria |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 1668264 | erythromycin lactobionate 500 MG Injection | Erythromycin lactobionate 500 mg by vein every six hours |
| 307675 | acetaminophen 32 MG/ML Oral Solution | Acetaminophen liquid 650 mg (20.3 mL) every six hours as needed for pain or fever |
| 197650 | erythromycin 500 MG Oral Tablet | Erythromycin 500 mg tablet every six hours |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 113 | Td (adult), 5 Lf tetanus toxoid, preservative free, adsorbed | Td vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 117015009 | Throat culture | Swabs of the nose and throat; First pair of clearance swabs; Second pair of clearance swabs |
| 29303009 | Electrocardiographic procedure | Heart tracing (ECG); Heart tracing (ECG) on the third hospital day; Heart tracing (ECG) at the sick visit; Heart tracing (ECG) at six weeks; Heart tracing (ECG) at three months |
| 49077009 | Flexible fiberoptic laryngoscopy | View of the larynx through the nose by the throat surgeon on call; View of the throat and larynx through the nose |
| 166434005 | Serum pregnancy test (B-HCG) | Blood pregnancy test |
| 51570005 | Administration of diphtheria antitoxin | Diphtheria antitoxin made from horse serum |
| 1370911009 | Assessment of swallowing | Swallowing test at the bedside by the speech therapist; Swallowing test by the speech therapist |
| 51110005 | Nerve conduction study | Nerve conduction study of the legs and right arm |
| 413107006 | Hepatitis C screening | Hepatitis C antibody |
| 171121004 | HIV screening | HIV antigen and antibody test |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 19123-9 | Magnesium [Mass/volume] in Serum or Plasma | Magnesium, mg/dL |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | ALT, U/L |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/dL |
| 10839-9 | Troponin I.cardiac [Mass/volume] in Serum or Plasma | Troponin I, ng/mL |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Pain in the throat (0 to 10), {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 19872-1 | FVC measured/predicted | FVC, percent of predicted, % |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, {score} |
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

The swab results, the toxin test, the ECG values, the breathing test in litres and the nerve signals are given in text, not as coded observations. The antitoxin is recorded as a procedure, because RxNorm lists it only as an ingredient.
