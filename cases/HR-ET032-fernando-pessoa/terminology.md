# Terminology — Fernando Pessoa

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the four-month review | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S; echoes the documented abdominal pain of his last illness (D) without a claim about its cause |
| Presenting finding, resolved at the second visit | ICD-10-CM FY2026 | R94.5 | Abnormal results of liver function studies | S |
| Active problem | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; anchored to the documented accounts of his drinking (D, probable) |
| Active problem, from the second visit | ICD-10-CM FY2026 | K70.30 | Alcoholic cirrhosis of liver without ascites | S; cirrhosis as his cause of death is R, disputed |
| Active problem | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; anchored to his documented heavy smoking (D, probable) |
| Sick visit, resolved at the four-month review | ICD-10-CM FY2026 | J20.9 | Acute bronchitis, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197901 | lorazepam 1 MG Oral Tablet (four-day withdrawal taper) |
| 313323 | thiamine 100 MG Oral Tablet |
| 310410 | folic acid 1 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, no more than 2,000 mg a day) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet (two tablets three times a day) |
| 198030 | 24 HR nicotine 0.875 MG/HR Transdermal System (21 mg per 24 hours; route recorded as topical, as in other records, because the generators have no transdermal route) |
| 197397 | benzonatate 100 MG Oral Capsule (as needed) |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 189 | HepB-CpG (two doses) |
| 52 | Hep A, adult (dose 1; dose 2 due) |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1920-8, 1742-6, 2324-2, 6768-6 | AST, ALT, GGT, alkaline phosphatase | U/L | laboratory |
| 1975-2, 1751-7, 6301-6 | Total bilirubin, albumin, INR | mg/dL, g/dL, {INR} | laboratory |
| 2276-4, 2502-3 | Ferritin, transferrin (iron) saturation | ng/mL, % | laboratory |
| 3040-3 | Lipase | U/L | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 1834-1 | Alpha-fetoprotein | ng/mL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8, 4548-4 | Total, HDL and LDL (calculated) cholesterol, triglycerides, HbA1c | mg/dL, % | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 75624-7 | AUDIT total score | {score} | survey |
| 44261-6, 55758-7, 70274-6 | PHQ-9, PHQ-2, GAD-7 | {score} | survey |

Vital signs use the nine LOINC codes of the dataset (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

Scores and calculations given in note text: FIB-4, Child-Pugh, MELD 3.0, PAWSS, CIWA-Ar, CRB-65, C-SSRS screener, the controlled attenuation parameter and the ten-year cardiovascular risk. Hepatitis A, B and C serology, HIV and the stool immunochemical test are qualitative and given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 45036003 | Ultrasonography of abdomen |
| 441491005 | Ultrasound elastography of liver (transient elastography) |
| 32962002 | CT of abdomen with contrast (pancreatic protocol) |

## Encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter (focused chronic-care visits) |
| 185345009 | Encounter for symptom (sick visit) |
| 86013001 | Periodic reevaluation and management of healthy individual (preventive visit) |

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |
