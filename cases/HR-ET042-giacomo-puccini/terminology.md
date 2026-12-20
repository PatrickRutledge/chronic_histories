# Terminology — Giacomo Puccini

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting symptoms at intake; resolved at the diagnosis visit | ICD-10-CM FY2026 | R49.0 | Dysphonia | S; echoes his documented months of sore throat |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | E11.65 | Type 2 diabetes mellitus with hyperglycemia | S; linked to his documented diabetes and insulin (D) |
| Known at intake (both_with_link) | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; linked to his documented heavy smoking (D) |
| Known at intake | ICD-10-CM FY2026 | E78.5 | Hyperlipidemia, unspecified | S |
| Recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | C32.1 | Malignant neoplasm of supraglottis | S; linked to his documented supraglottic squamous cell carcinoma (D) |
| Recorded at the sick visit; resolved at the five-week review | ICD-10-CM FY2026 | J69.0 | Pneumonitis due to inhalation of food and vomit | S |
| Recorded at the five-week review | ICD-10-CM FY2026 | H91.03 | Ototoxic hearing loss, bilateral | S |
| Recorded at the five-week review | ICD-10-CM FY2026 | R13.12 | Dysphagia, oropharyngeal phase | S |

Nicotine dependence (F17) is excluded from the safety-assessment rule, and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 861004 | metformin hydrochloride 1000 MG Oral Tablet |
| 847230 | 3 ML insulin glargine 100 UNT/ML Pen Injector (20 units, then 16 units) |
| 1652639 | 3 ML insulin lispro 100 UNT/ML Pen Injector (correction doses on dexamethasone days) |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 198030 | 24 HR nicotine 0.875 MG/HR Transdermal System (21 mg/24 h) |
| 198029 | 24 HR nicotine 0.583 MG/HR Transdermal System (14 mg/24 h) |
| 309311 | cisplatin 1 MG/ML Injectable Solution |
| 197582 | dexamethasone 4 MG Oral Tablet |
| 312078 | olanzapine 5 MG Oral Tablet |
| 312086 | ondansetron 8 MG Oral Tablet |
| 307675 | acetaminophen 32 MG/ML Oral Solution |
| 1010739 | lidocaine hydrochloride 20 MG/ML Mucous Membrane Topical Solution (viscous lidocaine 2%) |
| 1486566 | sodium fluoride 0.011 MG/MG Oral Gel (1.1% gel in trays) |
| 198741 | magnesium oxide 400 MG Oral Tablet |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet |
| 1650143 | doxycycline hyclate 100 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 1751-7 | ALT, AST, albumin | U/L, g/dL | laboratory |
| 3094-0 | Blood urea nitrogen (sick visit, for CURB-65) | mg/dL | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 9318-7 | Urine albumin-to-creatinine ratio | mg/g | laboratory |
| 2132-9 | Vitamin B12 | pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Vital signs use 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5. The distress thermometer, CURB-65, the penetration-aspiration scale, audiogram thresholds, glucose-monitor metrics and the Mini-Cog are given in note text.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 49077009 | Flexible fiberoptic laryngoscopy |
| 431326009 | CT of neck with contrast |
| 75385009 | CT of thorax with contrast |
| 450436003 | Positron emission tomography with computed tomography |
| 5019003 | Direct laryngoscopy with biopsy |
| 71658001 | Esophagoscopy for biopsy |
| 34043003 | Dental consultation and report |
| 252577008 | Pure tone audiometry |
| 441799006 | Intensity modulated radiation therapy |
| 399208008 | Plain X-ray of chest |
| 241149003 | Videofluoroscopy swallow |
| 43362002 | Fitting of hearing aid |
| 20067007 | Ocular fundus photography |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 135 | Influenza, high-dose, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Welcome to Medicare preventive examination |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | FTH, MTH, BRO, SIS | father, mother, brother, sister |
