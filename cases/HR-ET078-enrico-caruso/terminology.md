# Terminology — Enrico Caruso

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Every code below, vital signs and questionnaires included, was looked up with its display on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| J86.9 | Pyothorax without fistula |
| J18.1 | Lobar pneumonia, unspecified organism |
| R07.1 | Chest pain on breathing |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| J13 | Pneumonia due to Streptococcus pneumoniae |
| B02.9 | Zoster without complications |
| F17.211 | Nicotine dependence, cigarettes, in remission |

J86.9 is used because no opening between the lung and the pleural space was found. J18.1 is the intake code; it is replaced by J13 when the culture names the germ. F17.210 is replaced by F17.211 at the four-month review. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1659598 | ampicillin 2000 MG / sulbactam 1000 MG Injection |
| 854235 | 0.4 ML enoxaparin sodium 100 MG/ML Prefilled Syringe |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 359818 | nicotine 4 MG Oral Lozenge |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet |
| 313564 | valacyclovir 1000 MG Oral Tablet |

Alteplase and dornase alfa through the chest drain are recorded as a procedure, because the route list has no intrapleural route. RxNorm codes for them were not looked up.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 399208008 | Plain X-ray of chest |
| 25850001 | Ultrasonography of thorax |
| 91602002 | Thoracentesis |
| 443242009 | Insertion of drainage tube into pleural cavity using ultrasound guidance |
| 75385009 | CT of thorax with contrast |
| 711105000 | Instillation of thrombolytic agent into pleural cavity |
| 127783003 | Spirometry |
| 445133005 | Detection of Human herpesvirus 3 using polymerase chain reaction technique |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99396 and 90471 appear only as plain text. The family relationships use HL7 v3 RoleCode MTH and FTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 6301-6 | INR | INR in Platelet poor plasma by Coagulation assay | {INR} |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 3094-0 | Urea nitrogen | Urea nitrogen [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 72514-3 | Chest pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 20152-5 | FEV1, percent of predicted | FEV1 measured/predicted | % |
| 19872-1 | FVC, percent of predicted | FVC measured/predicted | % |
| 19926-5 | FEV1/FVC ratio | FEV1/FVC | % |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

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

Reference ranges are typical adult male ranges chosen for the teaching record. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. Results from the chest fluid are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, INR in {INR}, scores in {score}, and {tablet} for the combined antibiotic tablet.
