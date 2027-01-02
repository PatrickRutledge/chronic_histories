# Terminology — George Minot

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on January 1, 2027: LOINC, ICD-10-CM, SNOMED CT and CVX on tx.fhir.org, RxNorm on RxNav.

## Diagnoses (ICD-10-CM FY2026)

| Use | Code | Display |
|---|---|---|
| Problem from the first visit (both_with_link) | E10.65 | Type 1 diabetes mellitus with hyperglycemia |
| Problem from the first visit; resolved at the three-month review | R63.6 | Underweight |
| Problem from the first visit; resolved at the care-plan review | F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| Problem recorded the morning after the severe low | E10.649 | Type 1 diabetes mellitus with hypoglycemia without coma |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861007 | metformin hydrochloride 500 MG Oral Tablet |
| 847230 | 3 ML insulin glargine 100 UNT/ML Pen Injector |
| 1652639 | 3 ML insulin lispro 100 UNT/ML Pen Injector |
| 2180666 | glucagon 3 MG Nasal Powder |
| 313323 | thiamine 100 MG Oral Tablet |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |

The sensor, the meter and the dose-tracking cap are devices and are named in the notes.

## Results (LOINC)

| Code | Measure | Unit |
|---|---|---|
| 4548-4 | Hemoglobin A1c | % |
| 56540-8 | GAD65 antibody | [IU]/mL |
| 1986-9 | C-peptide | ng/mL |
| 6873-4 | Beta-hydroxybutyrate | mmol/L |
| 51990-0 (panel); 2345-7, 2951-2, 2823-3, 2075-0, 2028-9, 33037-3, 3094-0, 2160-0, 98979-8 | Basic metabolic panel | mg/dL, mmol/L, mL/min/{1.73_m2} |
| 2777-1, 19123-9 | Phosphate, magnesium | mg/dL |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g |
| 24331-1 (panel); 2093-3, 2085-9, 2571-8, 13457-7 | Lipids | mg/dL |
| 3016-3 | TSH | m[IU]/L |
| 106793-3 (panel); 97510-2, 104641-6, 104642-4, 97506-0 | 14-day sensor report | % |
| 44261-6, 55758-7, 75626-2 | PHQ-9, PHQ-2, AUDIT-C | {score} |

The IA-2 antibody result is positive or negative only and is given in the consultation text. Vital signs use the nine standard LOINC codes (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures, visits and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 440404000 | Ambulatory continuous glucose monitoring of interstitial tissue fluid with sensor placement |
| 401191002 | Diabetic foot examination |
| 134395001 | Diabetic retinopathy screening |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Vaccines (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |
