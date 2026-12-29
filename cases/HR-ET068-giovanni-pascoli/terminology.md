# Terminology — Giovanni Pascoli

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes, and the codes for the abdominal fluid results, were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| F10.20 | Alcohol dependence, uncomplicated |
| R18.8 | Other ascites |
| E46 | Unspecified protein-calorie malnutrition |
| K70.31 | Alcoholic cirrhosis of liver with ascites |
| K76.6 | Portal hypertension |
| N17.9 | Acute kidney failure, unspecified |
| A08.4 | Viral intestinal infection, unspecified |

R18.8 stands for the abdominal fluid at intake, before its cause was known; K70.31 and K76.6 replace it at the second visit. F10.20 is kept after the remission date. K76.6 carries the small varices; I85.10 (secondary esophageal varices without bleeding) would be a further code. E46 is used because the severity of the malnutrition was not graded. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198222 | spironolactone 100 MG Oral Tablet |
| 313323 | thiamine 100 MG Oral Tablet |
| 310410 | folic acid 1 MG Oral Tablet |
| 197901 | lorazepam 1 MG Oral Tablet |
| 430902 | baclofen 5 MG Oral Tablet |
| 197391 | baclofen 10 MG Oral Tablet |
| 200031 | carvedilol 6.25 MG Oral Tablet |
| 198223 | spironolactone 50 MG Oral Tablet |

Lorazepam was given only in hospital. Several medicines appear more than once, with a new entry for each change of dose or restart.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |
| 52 | Hep A, adult |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |
| 187 | zoster recombinant |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 178016006 | Diagnostic aspiration of peritoneal cavity |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 697001 | Hepatitis A virus antibody measurement |
| 827094004 | Alcohol detoxification |
| 45036003 | Ultrasonography of abdomen |
| 431839003 | MRI of liver with contrast |
| 445982009 | Endoscopy and biopsy of upper gastrointestinal tract |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99396, 99497, 90471 and 90472 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode FTH (father), MTH (mother), NSIS (natural sister) and NBRO (natural brother).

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
| 2284-8 | Folate | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 2502-3 | Transferrin saturation | Iron saturation [Mass Fraction] in Serum or Plasma | % |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 26502-5 | Ascitic fluid neutrophils | Neutrophils [#/volume] in Peritoneal fluid | /uL |
| 63549-0 | Serum-ascites albumin gradient | Albumin in serum - albumin in peritoneal fluid [Mass concentration difference] | g/dL |
| 2883-7 | Ascitic fluid protein | Protein [Mass/volume] in Peritoneal fluid | g/dL |
| 74661-0 | PEth | Phosphatidylethanol [Mass/volume] in Blood | ng/mL |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 1834-1 | AFP | Alpha-1-Fetoprotein [Mass/volume] in Serum or Plasma | ng/mL |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. eGFR (CKD-EPI 2021), Child-Pugh and MELD 3.0 are calculated from the record's own values; Child-Pugh, MELD 3.0, CIWA-Ar, grip strength and the animal naming test are given in text only. Units without a plain UCUM display follow the earlier records: INR in {INR}, eGFR in mL/min/{1.73_m2}, survey scores in {score}, and TSH in m[IU]/L. No plain UCUM problem arises for the medicines, which are all in mg.
