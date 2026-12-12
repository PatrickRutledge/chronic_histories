# Terminology — Miriam Makeba

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem, resolved at the second visit | ICD-10-CM FY2026 | R06.09 | Other forms of dyspnea | S |
| Active problem, from the second visit | ICD-10-CM FY2026 | I25.118 | Atherosclerotic heart disease of native coronary artery with other forms of angina pectoris | S |
| Active problem | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| Active problem | ICD-10-CM FY2026 | M17.0 | Bilateral primary osteoarthritis of knee | S; linked to her documented osteoarthritis (site synthetic) |
| Active problem | ICD-10-CM FY2026 | Z85.41 | Personal history of malignant neoplasm of cervix uteri | S; linked to her documented cervical cancer |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet (over the counter; stopped at intake) |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel (1% gel) |
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 2951-2, 2823-3, 3094-0, 2160-0, 98979-8, 2345-7 | Sodium, potassium, urea nitrogen, creatinine, eGFR (CKD-EPI 2021), fasting glucose | various | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8, 43396-1 | Total, HDL, LDL (calculated) and non-HDL cholesterol, triglycerides | mg/dL | laboratory |
| 43583-4 | Lipoprotein(a) | nmol/L | laboratory |
| 33762-6 | NT-proBNP | pg/mL | laboratory |
| 67151-1 | High-sensitivity troponin T | ng/L | laboratory |
| 10230-1 | Left ventricular ejection fraction (gated SPECT) | % | imaging |
| 88474-2 | Seattle Angina Questionnaire-7 summary score | {score} | survey |
| 72514-3 | Knee pain, 0 to 10 numeric rating | {score} | survey |
| 55758-7 | PHQ-2 | {score} | survey |
| 75626-2 | AUDIT-C | {score} | survey |

Reference ranges are typical adult female ranges; LDL and non-HDL carry the coronary disease goals. KOOS, JR. knee scores, the Mini-Cog and the Timed Up and Go are given in the notes. The ECG and the stress perfusion findings other than the ejection fraction are recorded as procedure narrative.

## Procedures, immunizations, and encounter types

- Procedures: SNOMED CT 268400002 (12 lead ECG), 446875000 (radionuclide electrocardiography gated myocardial perfusion stress study using technetium (99m-Tc) tetrofosmin), 395697009 (cardiac rehabilitation - phase 2) and 713603004 (advance care planning).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits and 281038008 (geriatric annual health check) for the subsequent annual wellness visit. No sick visit (recent-death rule). The services are named in plain text as HCPCS G0439 and CPT 99497; neither is used as a coded value.
- Immunizations: CVX 115 (Tdap), 187 (zoster recombinant), 303 (RSV, recombinant, protein subunit RSVpreF), 216 (PCV20), 135 (influenza, high-dose, trivalent) and 309 (COVID-19 mRNA).
- No known allergy: SNOMED CT 716186003.

## Vital signs

The five visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.
