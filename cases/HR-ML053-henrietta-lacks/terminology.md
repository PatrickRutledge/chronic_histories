# Terminology — Henrietta Lacks

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the consultation visit | ICD-10-CM FY2026 | N93.0 | Postcoital and contact bleeding | S; linked to her documented abnormal bleeding in 1951 (D) |
| Problem at intake, resolved at the surveillance visit | ICD-10-CM FY2026 | D50.0 | Iron deficiency anemia secondary to blood loss (chronic) | S |
| Problem recorded at the consultation visit, active at the end of the episode | ICD-10-CM FY2026 | C53.0 | Malignant neoplasm of endocervix | S; linked to her documented cervical cancer and the published HPV-18 adenocarcinoma description (D) |
| Social need at intake | ICD-10-CM FY2026 | Z59.82 | Transportation insecurity | S |
| Problem added at the sick visit, resolved at visit 3 | ICD-10-CM FY2026 | K52.0 | Gastroenteritis and colitis due to radiation | S |
| Problem added at the sick visit, resolved at visit 3 | ICD-10-CM FY2026 | E83.42 | Hypomagnesemia | S |
| Problem recorded at the three-month review | ICD-10-CM FY2026 | E89.41 | Symptomatic postprocedural ovarian failure | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310325 | ferrous sulfate 325 MG Oral Tablet (every other day) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |
| 309311 | cisplatin 1 MG/ML Injectable Solution (40 mg/m², 72 mg, weekly for five doses) |
| 312086 | ondansetron 8 MG Oral Tablet (as needed during cisplatin) |
| 978006 | loperamide hydrochloride 2 MG Oral Capsule (as needed during radiation enteritis) |
| 198741 | magnesium oxide 400 MG Oral Tablet (twice daily) |
| 242891 | 84 HR estradiol 0.00208 MG/HR Transdermal System (0.05 mg/day patch, twice weekly) |
| 260243 | progesterone 100 MG Oral Capsule (micronized, at night) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 751-8, 777-3 | Hemoglobin, MCV, white cells, neutrophils, platelets | g/dL, fL, 10*3/uL | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 2160-0, 98979-8 | Creatinine, eGFR (CKD-EPI 2021) | mg/dL, mL/min/{1.73_m2} | laboratory |
| 2951-2, 2823-3, 19123-9 | Sodium, potassium, magnesium | mmol/L, mg/dL | laboratory |
| 1742-6, 1751-7 | ALT, albumin | U/L, g/dL | laboratory |
| 21198-7 | Serum hCG | m[IU]/mL | laboratory |
| 15067-2, 2243-4 | FSH, estradiol | m[IU]/mL, pg/mL | laboratory |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 numeric rating | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. The ferritin of 22 ng/mL at visit 3 is inside the laboratory range and flagged normal but is below the CMID repletion target of 30 ng/mL; the notes explain this. The FSH range is the premenopausal follicular range. Qualitative results (HIV, hepatitis B and C tests, high-risk HPV typing, p16, urine culture, urine pregnancy test) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Punch biopsy of cervix: SNOMED CT 51675008, at intake, with consent limits stated.
- MRI of pelvis: SNOMED CT 2690005 (staging and three-month response).
- PET-CT: SNOMED CT 725928006 (staging and three-month response).
- Informed consent for procedure: SNOMED CT 182771004 (treatment consent naming fertility loss and menopause).
- Procurement of patient informed consent, investigational study: SNOMED CT 55149002 (research consent with a separate choice for each use).
- External beam radiation therapy procedure: SNOMED CT 33195004.
- Intracavitary brachytherapy: SNOMED CT 384692006.
- Advance care planning: SNOMED CT 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395 and 99497; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap), 216 (PCV20), 189 (HepB-CpG, two doses) and 140 (influenza, split virus, trivalent, preservative-free).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server (tx.fhir.org) and NLM RxNav on December 11, 2026. They do not imply that Henrietta Lacks received these diagnoses, tests, or medications during her lifetime.
