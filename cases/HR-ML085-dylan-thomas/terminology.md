# Terminology — Dylan Thomas

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All diagnosis, medicine, vaccine and procedure codes were looked up on December 28, 2026 (tx.fhir.org or RxNav), as were the spirometry, Asthma Control Test, exhaled carbon monoxide, PEth and liver stiffness codes. The other result codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| F10.20 | Alcohol dependence, uncomplicated |
| F10.230 | Alcohol dependence with withdrawal, uncomplicated |
| R05.3 | Chronic cough |
| J45.40 | Moderate persistent asthma, uncomplicated |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| G47.00 | Insomnia, unspecified |
| R74.01 | Elevation of levels of liver transaminase levels |
| K70.0 | Alcoholic fatty liver |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension |
| S52.552A | Other extraarticular fracture of lower end of left radius, initial encounter for closed fracture |

Two findings at intake stand in for causes not yet known and are resolved at the second visit: R05.3 (then J45.40) and R74.01 (then K70.0). The withdrawal episode, F10.230, is resolved at the same visit. F10.20 is the continuing diagnosis; a claim for the intake visit would carry F10.230 alone, and F10.20 is kept after early remission. R03.0 is resolved at the third visit. S52.552A is the code for the visit at which the fracture was first treated; later visits would use another seventh character. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197902 | lorazepam 2 MG Oral Tablet |
| 197901 | lorazepam 1 MG Oral Tablet |
| 313323 | thiamine 100 MG Oral Tablet |
| 2123111 | NDA020503 200 ACTUAT albuterol 0.09 MG/ACTUAT Metered Dose Inhaler |
| 1246304 | 120 ACTUAT budesonide 0.16 MG/ACTUAT / formoterol fumarate 0.0045 MG/ACTUAT Metered Dose Inhaler |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 1049621 | oxycodone hydrochloride 5 MG Oral Tablet |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |

Varenicline and lorazepam appear twice, once for each strength; varenicline was given in two courses. The albuterol code names one manufacturer's product because RxNav returned no code without one. The inhaler dose is written as {puff} or {inhalation}. Naloxone is written as 0.1 mL of the 40 mg/mL spray, which is 4 mg.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 189 | HepB-CpG |
| 52 | Hep A, adult |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 399208008 | Plain X-ray of chest |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 127783003 | Spirometry |
| 45036003 | Ultrasonography of abdomen |
| 441491005 | Ultrasound elastography of liver |
| 1290508009 | Plain X-ray of wrist, anteroposterior and lateral views |
| 79321009 | Application of splint |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99395, 99497 and 90471 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode FTH (father), MGRFTH (maternal grandfather), PGRFTH (paternal grandfather) and PAUNT (paternal aunt).

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 787-2 | MCV | MCV [Entitic mean volume] in Red Blood Cells by Automated count | fL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2324-2 | GGT | Gamma glutamyl transferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 6768-6 | Alkaline phosphatase | Alkaline phosphatase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1975-2 | Total bilirubin | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL |
| 1751-7 | Albumin | Albumin [Mass/volume] in Serum or Plasma | g/dL |
| 6301-6 | INR | INR in Platelet poor plasma by Coagulation assay | {INR} |
| 19123-9 | Magnesium | Magnesium [Mass/volume] in Serum or Plasma | mg/dL |
| 2777-1 | Phosphate | Phosphate [Mass/volume] in Serum or Plasma | mg/dL |
| 74661-0 | PEth | Phosphatidylethanol [Mass/volume] in Blood | ng/mL |
| 96701-8 | Exhaled carbon monoxide | Carbon monoxide/Gas total corrected for ambient CO Exhaled gas --at end expiration | [ppm] |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 77615-3 | Liver stiffness (transient elastography) | Liver stiffness by US.transient elastography | kPa |
| 20157-4 | FEV1 before bronchodilator | FEV1 --pre bronchodilation | L |
| 20152-5 | FEV1 percent predicted before bronchodilator | FEV1 measured/predicted | % |
| 19876-2 | FVC before bronchodilator | Forced vital capacity [Volume] Respiratory system by Spirometry --pre bronchodilation | L |
| 19926-5 | FEV1/FVC before bronchodilator | FEV1/FVC | {ratio} |
| 20155-8 | FEV1 after bronchodilator | FEV1 --post bronchodilation | L |
| 69970-2 | FEV1/FVC after bronchodilator | FEV1/FVC --post bronchodilation | {ratio} |
| 82668-5 | Asthma Control Test | Total score [ACT] | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. Lung function limits are the GLI Global race-neutral values for a man of 36 and 165 cm, computed from the published spreadsheet. eGFR (CKD-EPI 2021) is calculated from the record's own values. CIWA-Ar, the Insomnia Severity Index and breath alcohol are given in text only. Units without a plain UCUM display follow the earlier records: INR in {INR}, eGFR in mL/min/{1.73_m2}, FEV1/FVC in {ratio}, scores in {score}, and exhaled carbon monoxide in [ppm].
