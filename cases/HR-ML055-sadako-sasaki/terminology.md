# Terminology — Sadako Sasaki

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem known at intake (both_with_link); active throughout | ICD-10-CM FY2026 | C91.00 | Acute lymphoblastic leukemia not having achieved remission | S; anchored to her documented leukemia diagnosed at 12 (D); the B-cell lymphoblastic type is synthetic and the historical type is R. After the day-29 remission marrow a coder would use C91.01 (acute lymphoblastic leukemia, in remission); the record keeps one problem with one code because codes are not time-varying |
| Problem known at intake; resolved the next day | ICD-10-CM FY2026 | E79.0 | Hyperuricemia without signs of inflammatory arthritis and tophaceous disease | S |
| Problem recorded in interim maintenance; resolved at the care-plan review | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| Problem recorded at the sick visit; resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

Z92.3 (personal history of irradiation) was considered for the childhood exposure and not used: the exposure is recorded as true past history with its historical date, and the code is intended for therapeutic irradiation.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197319 | allopurinol 100 MG Oral Tablet |
| 312617 | prednisone 5 MG Oral Tablet (induction, and the maintenance pulses) |
| 1863354 | 2 ML vincristine sulfate 1 MG/ML Injection |
| 309650 | 4 ML daunorubicin 5 MG/ML Injection |
| 240906 | 5 ML pegaspargase 750 UNT/ML Injection |
| 313134 | sulfamethoxazole 40 MG/ML / trimethoprim 8 MG/ML Oral Suspension |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 1734917 | cyclophosphamide 500 MG Injection |
| 240416 | cytarabine 20 MG/ML Injectable Solution |
| 1536484 | mercaptopurine 20 MG/ML Oral Suspension (consolidation, interim maintenance and maintenance) |
| 1946772 | methotrexate 25 MG/ML Injectable Solution (high-dose intravenous) |
| 311282 | leucovorin 10 MG/ML Injectable Solution |
| 199362 | cholecalciferol 0.025 MG Oral Tablet (1,000 IU) |
| 197583 | dexamethasone 6 MG Oral Tablet |
| 1191138 | doxorubicin hydrochloride 2 MG/ML Injectable Solution |
| 198269 | thioguanine 40 MG Oral Tablet |
| 105585 | methotrexate 2.5 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

Intrathecal cytarabine and methotrexate are recorded as procedures, because the schema's route list has no intrathecal route.

## Results (LOINC 2.83)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 751-8 | Neutrophils [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 709-6 | Blasts/Leukocytes in Blood by Manual count | % | laboratory |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 3084-1 | Urate [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 14804-9 | Lactate dehydrogenase [Enzymatic activity/volume] in Serum or Plasma by Lactate to pyruvate reaction | U/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2777-1 | Phosphate [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 3255-7 | Fibrinogen [Mass/volume] in Platelet poor plasma by Coagulation assay | mg/dL | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1975-2 | Bilirubin.total [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 26465-5 | Leukocytes [#/volume] in Cerebrospinal Fluid | /uL | laboratory |
| 10230-1 | Left ventricular Ejection fraction | % | imaging |
| 62292-8 | 25-Hydroxyvitamin D3+25-Hydroxyvitamin D2 [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 2465-3 | IgG [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |

Reference ranges are typical ranges for a 12-year-old girl chosen for the teaching record; the blast reference range is 0 to 0. No eGFR is reported. Bone marrow morphology, minimal residual disease, leukemia genetics (karyotype, FISH, Ph-like screen), TPMT and NUDT15 genotype, methotrexate levels, infection serologies, the respiratory pathogen panel, the ASQ and the CRAFFT are recorded in note text. The PHQ-A (LOINC 89204-2) would suit her age better than the PHQ-2 but is not accepted by the validator. Her BMI-for-age percentile (LOINC 59576-9 in US Core) has no field in the schema and is given in the notes.

## Procedures, immunizations, and encounter types

- Flow cytometry: SNOMED CT 64444005. Plain X-ray of chest: 399208008. Implantation of venous access port: 80402001. Bone marrow aspiration procedure: 49401003 (diagnosis and day 29). Intrathecal injection of chemotherapeutic agent: 171765004 (lumbar punctures with intrathecal cytarabine or methotrexate). Intravenous blood transfusion of platelets: 180208003. Intravenous blood transfusion of packed cells: 180207008. Echocardiography: 40701008. Chromosome analysis, cytogenetic procedure AND/OR molecular biology method: 108261007. Children's vision screening: 408761008. Pure tone audiometry: 252577008. Advance care planning: 713603004.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. Services are named in plain text as CPT 99214, 99394, 96127, 99173 and 92551; CPT is not used as a coded value.
- Immunizations: CVX 140 (influenza, split virus, trivalent, preservative-free).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units, measured with a pediatric cuff. Blood pressure is interpreted against the 2017 AAP percentiles for age, sex and height, and BMI against the CDC BMI-for-age chart.

## Review note

Codes were checked against the public terminology server (tx.fhir.org) and NLM RxNav on December 11, 2026. They do not imply that Sadako Sasaki received these diagnoses, tests, or medications during her lifetime.
