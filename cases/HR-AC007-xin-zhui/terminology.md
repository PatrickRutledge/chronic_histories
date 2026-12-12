# Terminology — Xin Zhui

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | R07.89 | Other chest pain | S |
| Presenting problem at intake, resolved at the consultation visit | ICD-10-CM FY2026 | R10.11 | Right upper quadrant pain | S |
| Finding at intake | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Finding at intake | ICD-10-CM FY2026 | E78.2 | Mixed hyperlipidemia | S |
| Finding at intake | ICD-10-CM FY2026 | R73.03 | Prediabetes | S |
| Finding at intake | ICD-10-CM FY2026 | E66.811 | Obesity, class 1 | S |
| Problem recorded at the consultation | ICD-10-CM FY2026 | I25.118 | Atherosclerotic heart disease of native coronary artery with other forms of angina pectoris | S |
| Problem recorded at the consultation visit, resolved after cholecystectomy | ICD-10-CM FY2026 | K80.20 | Calculus of gallbladder without cholecystitis without obstruction | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J00 | Acute nasopharyngitis [common cold] | S |

The autopsy findings on her body (atherosclerosis and coronary narrowing, gallstones, parasites, lumbar disc and forearm findings, lung findings) are historical claims graded D, and the cause of death and the disputed diabetes, hypertension and high cholesterol are R (see sources.md). None is coded.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet (as needed) |
| 259255 | atorvastatin 80 MG Oral Tablet (from the consultation) |
| 314076 | lisinopril 10 MG Oral Tablet (from the consultation) |
| 349556 | ezetimibe 10 MG Oral Tablet (from the eight-week review) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed for one week during the cold) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 3094-0, 2160-0, 98979-8, 2345-7, 17861-6 | Sodium, potassium, urea nitrogen, creatinine, eGFR (CKD-EPI 2021), glucose, calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2 | ALT, AST, alkaline phosphatase, total bilirubin | U/L, mg/dL | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 2571-8, 13457-7 | Total cholesterol, HDL, triglycerides, LDL (calculated) | mg/dL | laboratory |
| 43396-1 | Non-HDL cholesterol | mg/dL | laboratory |
| 43583-4 | Lipoprotein(a) | nmol/L | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g{creat} | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 10230-1 | Left ventricular ejection fraction | % | imaging |
| 44261-6, 55758-7, 75626-2 | PHQ-9, PHQ-2, AUDIT-C | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them, and the LDL and non-HDL goals for chronic coronary disease are given in the range text. Qualitative and descriptive results (coronary CT angiography, gallbladder ultrasound, ECG, HPV test, fecal immunochemical test, HIV and hepatitis B and C screening, mammography, surgical pathology) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Resting 12-lead ECG: SNOMED CT 29303009 (Electrocardiographic procedure), at intake.
- Coronary CT angiography: SNOMED CT 419545005 (CT angiography of coronary artery with contrast), at the consultation.
- Transthoracic echocardiogram: SNOMED CT 433236007, at the consultation.
- Gallbladder and bile duct ultrasound: SNOMED CT 44052005 (Ultrasonography of biliary tract), at the consultation visit.
- Cardiac rehabilitation, 36 sessions: SNOMED CT 313395003.
- Laparoscopic cholecystectomy: SNOMED CT 45595009.
- Screening mammography: SNOMED CT 24623002.
- Advance care planning: SNOMED CT 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99396 and 99497; CPT is not used as a coded value.
- Immunizations: CVX 216 (PCV20), 115 (Tdap) and 189 (HepB-CpG, dose 1).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 11, 2026. They do not imply that Xin Zhui received these diagnoses, tests, or medications during her lifetime.
