# Terminology — Lee Jung-seob

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | F33.41 | Major depressive disorder, recurrent, in partial remission | S; anchored to his documented guilt, food refusal, tube feeding and ECT in 1955 and an earlier depressive period (D); the historical diagnosis is disputed (R) |
| Problem recorded at intake | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; linked to his documented heavy drinking and the 2022 review's reading of alcohol dependence (D) |
| Finding at intake, resolved at the second visit | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Problem recorded at intake, resolved at the five-month review | ICD-10-CM FY2026 | E44.0 | Moderate protein-calorie malnutrition | S; anchored to his documented food refusal (D) |
| Diagnosis at the second visit | ICD-10-CM FY2026 | K70.2 | Alcoholic fibrosis and sclerosis of liver | S |
| Problem recorded at intake | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; anchored to the cigarettes and pipe in the 2022 review (D) |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 312938 | sertraline 100 MG Oral Tablet (one each morning) |
| 312078 | olanzapine 5 MG Oral Tablet (one at bedtime) |
| 313323 | thiamine 100 MG Oral Tablet (one daily) |
| 310410 | folic acid 1 MG Oral Tablet (one daily, to eight weeks) |
| 198741 | magnesium oxide 400 MG Oral Tablet (one daily, to eight weeks) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet (two tablets three times daily) |
| 198030 | 24 HR nicotine 0.875 MG/HR Transdermal System (21 mg patch) |
| 198029 | 24 HR nicotine 0.583 MG/HR Transdermal System (14 mg patch) |
| 359817 | nicotine 2 MG Oral Lozenge (as needed) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, no more than 2,000 mg a day) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 2160-0, 98979-8 | Sodium, potassium, glucose, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 2324-2 | GGT | U/L | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 19123-9, 2777-1 | Magnesium, phosphate | mg/dL | laboratory |
| 2284-8, 2132-9 | Folate, vitamin B12 | ng/mL, pg/mL | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL cholesterol, triglycerides | mg/dL | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |

The MDQ and AIMS scores and the controlled attenuation parameter appear in note text only.

## Vital signs (LOINC)

8302-2 body height, 29463-7 body weight, 39156-5 BMI, 8480-6 systolic and 8462-4 diastolic blood pressure, 8867-4 heart rate, 9279-1 respiratory rate, 8310-5 body temperature, 59408-5 oxygen saturation by pulse oximetry.

## Procedures and other codes (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Intake ECG |
| 171121004 | HIV screening | Intake |
| 413107006 | Hepatitis C screening | Intake |
| 171122006 | Hepatitis B screening | Intake |
| 697001 | Hepatitis A virus antibody measurement | Intake |
| 45036003 | Ultrasonography of abdomen | Second visit |
| 441491005 | Ultrasound elastography of liver | Second visit |
| 713603004 | Advance care planning | Preventive visit |
| 716186003 | No known allergy | Allergy assertion |
| 390906007 | Follow-up encounter | Focused visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit |

## Immunizations (CVX)

| Code | Display | Date |
|---|---|---|
| 189 | HepB-CpG | Second visit (dose 1) and eight-week visit (dose 2) |
| 52 | Hep A, adult | Second visit (dose 1) |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Preventive visit |
| 115 | Tdap | Preventive visit |

## Family history relationships (HL7 v3 RoleCode)

FTH father; SON natural son.
