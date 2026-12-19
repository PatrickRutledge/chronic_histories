# Terminology — Sukumar Ray

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem recorded at intake | ICD-10-CM FY2026 | B55.0 | Visceral leishmaniasis | S; linked to his documented kala-azar (D) |
| Finding at intake, resolved at the day-21 review | ICD-10-CM FY2026 | D61.818 | Other pancytopenia | S |
| Problem added at the sick visit, resolved | ICD-10-CM FY2026 | E87.6 | Hypokalemia | S |
| Second code on the same problem | ICD-10-CM FY2026 | E83.42 | Hypomagnesemia | S |
| Third code on the same problem | ICD-10-CM FY2026 | T36.7X5A | Adverse effect of antifungal antibiotics, systemically used, initial encounter | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 967385 | amphotericin B liposomal 50 MG Injection (155 mg, 3 mg/kg, intravenously on days 1 to 5, 14 and 21) |
| 198440 | acetaminophen 500 MG Oral Tablet (1000 mg as needed for fever, no more than 3000 mg a day) |
| 198116 | potassium chloride 20 MEQ Extended Release Oral Tablet (twice daily from the sick visit to the end of treatment) |
| 198741 | magnesium oxide 400 MG Oral Tablet (twice daily from the sick visit to the end of treatment) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 751-8, 777-3 | Hemoglobin, white cells, neutrophils, platelets | g/dL, 10*3/uL | laboratory |
| 17849-1 | Reticulocytes | % | laboratory |
| 1742-6, 1920-8, 1975-2, 6768-6 | ALT, AST, total bilirubin, alkaline phosphatase | U/L, mg/dL | laboratory |
| 2885-2, 1751-7, 10834-0 | Total protein, albumin, globulin (calculated) | g/dL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7, 17861-6 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose, calcium | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 19123-9 | Magnesium | mg/dL | laboratory |
| 1988-5, 2276-4 | C-reactive protein, ferritin | mg/L, ng/mL | laboratory |
| 2571-8, 3255-7 | Triglycerides, fibrinogen | mg/dL | laboratory |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. Qualitative results (malaria smears and antigen test, blood cultures, HIV, hepatitis B and C tests, Leishmania PCR and culture at the CDC, interferon-gamma release assay) are recorded as narrative; the rK39 rapid test and the bone marrow findings are procedures with their results in the display.

## Procedures, immunizations, and encounter types

- rK39 rapid test: SNOMED CT 122033006 (Measurement of Leishmania donovani antibody), at intake.
- Abdominal ultrasound: SNOMED CT 45036003 (Ultrasonography of abdomen), at intake and three months after treatment.
- Chest X-ray: SNOMED CT 399208008 (Plain X-ray of chest), at intake.
- Bone marrow aspirate: SNOMED CT 42622002 (Bone marrow aspiration procedure, posterior iliac crest), at the consultation.
- ECG: SNOMED CT 29303009 (Electrocardiographic procedure), at the sick visit.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395, 99497, 99214 and 93000; CPT is not used as a coded value.
- Immunizations: CVX 189 (HepB-CpG, two doses) and 115 (Tdap).
- No known allergy: SNOMED CT 716186003. Family history relationship: HL7 RoleCode FTH (father).

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 19, 2026. They do not imply that Sukumar Ray received these diagnoses, tests, or medications during his lifetime.
