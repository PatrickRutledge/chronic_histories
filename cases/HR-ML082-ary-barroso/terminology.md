# Terminology — Ary Barroso

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the ferritin, transferrin saturation and liver stiffness codes were looked up on December 27, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| F10.20 | Alcohol dependence, uncomplicated |
| D69.6 | Thrombocytopenia, unspecified |
| Z72.820 | Sleep deprivation |
| K70.30 | Alcoholic cirrhosis of liver without ascites |
| K76.6 | Portal hypertension |
| K04.7 | Periapical abscess without sinus |

D69.6 stands for the low platelet count at intake, before its cause was known; K70.30 and K76.6 replace it at the second visit. F10.20 is kept after the early remission date. A single liver nodule under 1 cm has no code of its own and is described in the cirrhosis entry. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet |
| 1483744 | naltrexone hydrochloride 50 MG Oral Tablet |
| 200031 | carvedilol 6.25 MG Oral Tablet |
| 200032 | carvedilol 12.5 MG Oral Tablet |
| 308191 | amoxicillin 500 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |

The first dose of naltrexone is half of the 50 mg tablet. Carvedilol appears twice, once for each strength.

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
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171122006 | Hepatitis B screening |
| 697001 | Hepatitis A virus antibody measurement |
| 171126009 | Tuberculosis screening |
| 45036003 | Ultrasonography of abdomen |
| 441491005 | Ultrasound elastography of liver |
| 713603004 | Advance care planning |
| 173291009 | Simple extraction of tooth |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

CPT 99396, 99497, 90471 and 90472 appear only as plain text in the preventive visit. Family relationships use HL7 v3 RoleCode FTH (father) and MTH (mother).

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
| 74661-0 | PEth | Phosphatidylethanol [Mass/volume] in Blood | ng/mL |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |
| 1834-1 | AFP | Alpha-1-Fetoprotein [Mass/volume] in Serum or Plasma | ng/mL |
| 77615-3 | Liver stiffness (transient elastography) | Liver stiffness by US.transient elastography | kPa |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. eGFR (CKD-EPI 2021), FIB-4, Child-Pugh and MELD 3.0 are calculated from the record's own values; the last three, CIWA-Ar and the animal naming test are given in text only. Units without a plain UCUM display follow the earlier records: INR in {INR}, eGFR in mL/min/{1.73_m2}, survey scores in {score}, and TSH in m[IU]/L.
