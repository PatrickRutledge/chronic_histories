# Terminology — Candido Portinari

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes verified on December 20, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX through tx.fhir.org `CodeSystem/$lookup`; RxNorm through RxNav (`rxcui.json` with search=0 and `properties.json`).

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem diagnosed at intake, active throughout | ICD-10-CM FY2026 | T56.0X1A | Toxic effect of lead and its compounds, accidental (unintentional), initial encounter | S; linked to the documented lead content of his paints (D) and the retrospective reading of his illness (R) |
| Exposure problem at intake, active throughout; the reason for the referral with the lead problem | ICD-10-CM FY2026 | Z57.5 | Occupational exposure to toxic agents in other industries | S; linked to his documented work as a painter (D) |
| Second code on the exposure problem | ICD-10-CM FY2026 | Z77.011 | Contact with and (suspected) exposure to lead | S |
| Finding at intake, resolved at the monthly lead review | ICD-10-CM FY2026 | D64.9 | Anemia, unspecified | S |
| Finding at intake, resolved at the six-month review | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |
| Problem added at the sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | L24.2 | Irritant contact dermatitis due to solvents | S |

T56.0X1A (initial encounter) is kept on the lead problem for the whole episode, as the problem list records the diagnosis once; T56.0X1D (subsequent encounter) was checked and exists for use on later claims.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution (17 g daily as needed, intake to the five-week review) |
| 198227 | succimer 100 MG Oral Capsule (700 mg every 8 hours for 5 days, then every 12 hours for 14 days; two medication entries) |
| 1014314 | triamcinolone acetonide 1 MG/ML Topical Cream (0.1%, twice daily for up to 14 days at the sick visit) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 77307-7 | Lead [Mass/volume] in Venous blood | ug/dL | laboratory |
| 33007-6 | Protoporphyrin.zinc [Mass/volume] in Blood | ug/dL | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 3084-1 | Uric acid | mg/dL | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and LDL (calculated) cholesterol, triglycerides | mg/dL | laboratory |
| 72514-3 | Pain severity, 0 to 10 numeric rating (abdominal pain) | {score} | survey |
| 72172-0 | MoCA total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |

The blood lead uses 77307-7 (venous blood). The older code 5671-3, used by some earlier records, is marked inactive on tx.fhir.org (LOINC 2.83), and the record specifies a venous sample as the CDC and CSTE reference value does. Urine arsenic, mercury and cadmium from intake, the weekly succimer safety tests drawn between visits, the industrial hygienist's wipe samples, and the HIV and hepatitis C antibody tests appear only in note text.

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures and encounters (SNOMED CT)

| Code | Display |
|---|---|
| 104130000 | Peripheral blood smear examination, light microscopy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant (dose 1 of 2) |
| 115 | Tdap |

## Family history (HL7 v3 RoleCode)

FTH father, MTH mother.
