# Terminology — Queen Inhyeon

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Resolved problem | ICD-10-CM FY2026 | M25.551 | Pain in right hip | S; presenting problem linked to her documented 1700 onset; superseded at the one-week review |
| Active problem | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S |
| Active problem | ICD-10-CM FY2026 | N92.0 | Excessive and frequent menstruation with regular cycle | S |
| Resolved problem | ICD-10-CM FY2026 | M00.08 | Staphylococcal arthritis, vertebrae | S; pyogenic sacroiliitis (MSSA), recorded at the one-week review, resolved at the three-month review; linked to her documented illness |
| Resolved problem | ICD-10-CM FY2026 | B37.31 | Acute candidiasis of vulva and vagina | S; recorded at the sick visit, resolved at the end-of-treatment review |

ICD-10-CM has no code specific to infection of the sacroiliac joint; see sources.md, Editorial resolutions.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (as needed; stopped at the end of treatment) |
| 198014 | naproxen 500 MG Oral Tablet (one week) |
| 310325 | ferrous sulfate 325 MG Oral Tablet (every other day) |
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet (two days, until susceptibilities) |
| 309114 | cephalexin 500 MG Oral Capsule (1 g four times daily for six weeks) |
| 197699 | fluconazole 150 MG Oral Tablet (single dose) |
| 883826 | tranexamic acid 650 MG Oral Tablet (heavy-flow days) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 6690-2, 751-8, 718-7, 787-2, 777-3 | White blood cell count, neutrophils, hemoglobin, MCV, platelets | 10*3/uL, g/dL, fL | laboratory |
| 2951-2, 2823-3 | Sodium, potassium | mmol/L | laboratory |
| 2160-0, 2345-7, 3084-1 | Creatinine, glucose, uric acid | mg/dL | laboratory |
| 98979-8 | eGFR (CKD-EPI 2021) | mL/min/{1.73_m2} | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 1988-5, 4537-7 | C-reactive protein, ESR (Westergren) | mg/L, mm/h | laboratory |
| 2276-4, 2502-3 | Ferritin, transferrin saturation | ng/mL, % | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 72514-3 | Pain severity, 0 to 10 numeric rating | {score} | survey |
| 55758-7 | PHQ-2 total score (intake) | {score} | survey |
| 44261-6 | PHQ-9 total score (preventive visit) | {score} | survey |
| 70274-6 | GAD-7 total score (preventive visit) | {score} | survey |
| 75626-2 | AUDIT-C total score (preventive visit) | {score} | survey |

eGFR values are calculated from the synthetic creatinine with the 2021 CKD-EPI creatinine equation for a woman of 32 (33 from the one-week review). Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them, and validation checks that every flag agrees with its range. The ferritin reference range (15 to 150 ng/mL) is the laboratory range; the CMID and ASH 2026 diagnostic threshold for iron deficiency (30 ng/mL, or below 100 ng/mL with inflammation) is applied in the notes. Qualitative results (urine pregnancy test, blood and aspirate cultures, HIV test, KOH and wet mount) are recorded as procedures. Results drawn between visits are given in note text.

## Procedures, immunizations, and family history

- Urine pregnancy test: SNOMED CT 104406007 (Chorionic gonadotropin measurement, qualitative). Blood cultures: 30088009 (Blood culture). MRI of the pelvis with contrast: 433138001. CT-guided aspiration: 710791003 (CT guided puncture and aspiration). HIV test: 165813002 (Human immunodeficiency virus antibody test). KOH and saline wet mount: 27318003 (KOH preparation). Transvaginal pelvic ultrasound: 426491001 (Transvaginal ultrasound examination of female genital tract).
- Immunizations: CVX 08 (hepatitis B, pediatric; infant series), 03 (MMR), 21 (varicella), 62 (HPV, quadrivalent), 115 (Tdap), 140 (influenza, trivalent, two seasons), and 309 (COVID-19 mRNA, two seasons).
- No known allergy: SNOMED CT 716186003.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 185345009 (encounter for symptom) for the sick visit, and 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit. The services are named in plain text as CPT 99395, 99497, and 96127; CPT is not used as a coded value.
- Family relationship: HL7 RoleCode FTH (father).

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 11, 2026. They do not imply that Queen Inhyeon received these diagnoses, tests, or medications during her lifetime.
