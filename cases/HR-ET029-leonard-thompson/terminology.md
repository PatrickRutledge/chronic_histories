# Terminology — Leonard Thompson

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem from intake (both_with_link) | ICD-10-CM FY2026 | E10.65 | Type 1 diabetes mellitus with hyperglycemia | S; linked to his documented childhood-onset, insulin-dependent diabetes and its retrospective classification |
| Problem from intake; resolved at the six-month review | ICD-10-CM FY2026 | E10.649 | Type 1 diabetes mellitus with hypoglycemia without coma | S |
| Finding from intake; resolved (not confirmed) at the three-month review | ICD-10-CM FY2026 | R80.9 | Proteinuria, unspecified | S |
| Social problem from intake; resolved at the second visit | ICD-10-CM FY2026 | Z91.120 | Patient's intentional underdosing of medication regimen due to financial hardship | S; anchored to his documented charity admission |
| Problem recorded at the sick visit; resolved at the pump start | ICD-10-CM FY2026 | J10.1 | Influenza due to other identified influenza virus with other respiratory manifestations | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 847230 | 3 ML insulin glargine 100 UNT/ML Pen Injector (24, then 20, then 18 units at bedtime; later a backup pen for pump failure, 15 units) |
| 1652639 | 3 ML insulin lispro 100 UNT/ML Pen Injector (fixed mealtime doses, then carbohydrate counting; later a backup pen) |
| 242120 | insulin lispro 100 UNT/ML Injectable Solution (in the automated insulin delivery pump) |
| 2180666 | glucagon 3 MG Nasal Powder |
| 312122 | oseltamivir 75 MG Oral Capsule (five days) |

The sensor, pump, pods and blood ketone meter are devices, named in the notes. Acetaminophen at the sick visit is advice only, not recorded as a medication.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2345-7, 2951-2, 2823-3, 2075-0, 2028-9, 33037-3, 3094-0, 2160-0, 98979-8 | Glucose, sodium, potassium, chloride, bicarbonate (total CO2), anion gap, urea nitrogen, creatinine, eGFR (CKD-EPI 2021) | mg/dL, mmol/L, mL/min/{1.73_m2} | laboratory |
| 6873-4 | Beta-hydroxybutyrate (serum) | mmol/L | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 2571-8, 13457-7 | Total cholesterol, HDL, triglycerides, LDL (calculated) | mg/dL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 31017-7, 2458-8 | Tissue transglutaminase IgA antibody; total IgA | U/mL; mg/dL | laboratory |
| 106793-3 | Continuous glucose monitoring time in ranges panel (organizer) | — | panel |
| 97510-2 | Time in range 70 to 180 mg/dL (14-day sensor) | % | laboratory |
| 104641-6 | Time below 70 mg/dL (14-day sensor) | % | laboratory |
| 104642-4 | Time below 54 mg/dL (14-day sensor) | % | laboratory |
| 97506-0 | Glucose management indicator (14-day sensor) | % | laboratory |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

The Gold hypoglycemia-awareness score and the Type 1 Diabetes Distress Scale are given in note text only. Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 440404000 | Ambulatory continuous glucose monitoring of interstitial tissue fluid with sensor placement | Sensor start at intake |
| 401191002 | Diabetic foot examination | Intake |
| 772835009 | Detection of Influenza A virus using PCR - polymerase chain reaction technique | Sick visit (influenza A detected; influenza B and SARS-CoV-2 not detected) |
| 846662007 | Insulin pump education | Automated insulin delivery start |
| 171121004 | HIV screening | Preventive visit (nonreactive) |
| 413107006 | Hepatitis C screening | Preventive visit (nonreactive) |
| 134395001 | Diabetic retinopathy screening | Retinal photographs at the preventive visit (no retinopathy) |

## Immunizations (CVX)

| Code | Display | Dates |
|---|---|---|
| 140 | Influenza, split virus, trivalent, PF | Intake; six-month review (new season) |
| 309 | COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL | Intake |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Preventive visit |
| 189 | HepB-CpG | Preventive visit; three-month review |
| 165 | HPV9 | Preventive visit; three-month review; six-month review |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Chronic-care follow-ups |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit (preventive_adult) |
| 716186003 | No known allergy | Allergy assertion |

Codes were checked against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm) on December 16, 2026, using the displays the servers return. Billing codes (CPT) appear only as plain text in billing notes.
