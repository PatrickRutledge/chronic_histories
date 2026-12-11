# Terminology — Sacagawea

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem known at intake (both_with_link); resolved at the end-of-treatment review | ICD-10-CM FY2026 | N73.9 | Female pelvic inflammatory disease, unspecified | S; anchored to her documented febrile illness with lower abdominal pain at the Great Falls and linked to the retrospective suggestion of pelvic inflammatory disease (R) |
| Problem known at intake | ICD-10-CM FY2026 | D50.9 | Iron deficiency anemia, unspecified | S; anchored to her documented recent first birth and hard travel |
| Problem known at intake (both_with_link); resolved at the 72-hour review | ICD-10-CM FY2026 | E87.6; E83.42 | Hypokalemia; Hypomagnesemia | S; anchored to the documented twitching of her fingers and arms and the retrospective suggestion of mineral loss (R) |
| Social need known at intake | ICD-10-CM FY2026 | Z59.41 | Food insecurity | S |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | O91.23 | Nonpurulent mastitis associated with lactation | S |
| Problem recorded at the consultation | ICD-10-CM FY2026 | Z30.017 | Encounter for initial prescription of implantable subdermal contraceptive | S |

N73.9 is used because the diagnosis is clinical (CDC minimum criteria) and the ultrasound shows no tubal or ovarian abnormality; N70.03 (acute salpingitis and oophoritis) is the alternative a coder may prefer.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1665005 | ceftriaxone 500 MG Injection (one intramuscular dose) |
| 1649988 | doxycycline hyclate 100 MG Oral Capsule (14 days) |
| 311681 | metronidazole 500 MG Oral Tablet (14 days) |
| 197805 | ibuprofen 400 MG Oral Tablet (as needed) |
| 310325 | ferrous sulfate 325 MG Oral Tablet (every other morning) |
| 309114 | cephalexin 500 MG Oral Capsule (10 days, mastitis) |
| 389221 | etonogestrel 68 MG Drug Implant |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cell count, platelets | g/dL, fL, 10*3/uL | laboratory |
| 1988-5 | C-reactive protein | mg/L | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 50190-8 | Iron and iron-binding capacity panel (organizer) | — | panel |
| 2498-4, 2500-7, 2502-3 | Serum iron, total iron-binding capacity, transferrin saturation | ug/dL, % | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 2160-0 | Sodium, potassium, glucose, creatinine | mmol/L, mg/dL | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 99046-5 | Edinburgh Postnatal Depression Scale total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. No eGFR is reported, because the CKD-EPI equation is validated from age 18. The pregnancy, gonorrhea, chlamydia, trichomonas, HIV and syphilis tests, the ECG and the pelvic ultrasound are recorded in note text.

## Procedures, immunizations, and encounter types

- Manual pelvic examination: SNOMED CT 35025007. Urine pregnancy test: 167252002. Chlamydia trachomatis nucleic acid assay (with gonorrhea and trichomonas on the same swab): 398452009. HIV-1/HIV-2 antigen/antibody combination immunoassay: 710311002. Treponema pallidum antibody by screening enzyme immunoassay: 374971000119102. Electrocardiographic procedure: 29303009. Transvaginal ultrasonography of pelvis: 429915000. Implantation of subcutaneous contraceptive: 169553002. Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. Services are named in plain text as CPT 99214, 99394, 96127, 90656, 90651, 90619, 90460 and 90461; CPT is not used as a coded value.
- Immunizations: CVX 140 (influenza), 165 (HPV9, dose 1 of 3), 203 (MenACWY-TT booster).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server (tx.fhir.org) and NLM RxNav on December 11, 2026. They do not imply that Sacagawea received these diagnoses, tests, or medications during her lifetime.
