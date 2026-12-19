# Terminology — King Jeongjo

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, resolved at the six-week review | ICD-10-CM FY2026 | L02.13 | Carbuncle of neck | S; echoes his documented boils (D) |
| Problem at intake; reason for the dermatology consultation | ICD-10-CM FY2026 | L02.92 | Furuncle, unspecified | S; echoes his documented boils (D) |
| Problem at intake | ICD-10-CM FY2026 | F17.210 | Nicotine dependence, cigarettes, uncomplicated | S; echoes his documented fondness for tobacco (D, probable) |
| Problem at intake | ICD-10-CM FY2026 | R73.03 | Prediabetes | S |
| Problem recorded at the consultation | ICD-10-CM FY2026 | Z22.322 | Carrier or suspected carrier of Methicillin resistant Staphylococcus aureus | S |
| Problem at intake | ICD-10-CM FY2026 | Z72.820 | Sleep deprivation | S; echoes his documented sleeplessness (D) |
| Problem recorded at the preventive visit | ICD-10-CM FY2026 | H52.4 | Presbyopia | S; echoes his documented need for eyeglasses (D) |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1649988 | doxycycline hyclate 100 MG Oral Capsule (twice daily for seven days) |
| 636671 | varenicline 0.5 MG Oral Tablet (starting week: once daily for three days, then twice daily) |
| 636676 | varenicline 1 MG Oral Tablet (twice daily, two 12-week courses) |
| 311878 | mupirocin 0.02 MG/MG Nasal Ointment (2%, twice daily in both nostrils for five days; two courses) |
| 2587890 | chlorhexidine gluconate 40 MG/ML Topical Solution (4% wash once daily for five days; two courses) |

Dilute household bleach baths are self-care instructions, not a coded medication.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2345-7, 2951-2, 2823-3, 2160-0, 98979-8 | Glucose, sodium, potassium, creatinine, eGFR (CKD-EPI 2021) | mg/dL, mmol/L, mL/min/{1.73_m2} | laboratory |
| 4548-4 | Hemoglobin A1c | % | laboratory |
| 2093-3, 13457-7, 2085-9, 2571-8 | Total cholesterol, LDL cholesterol (calculated), HDL cholesterol, triglycerides | mg/dL | laboratory |
| 1742-6, 1920-8 | ALT, AST | U/L | laboratory |
| 96701-8 | Exhaled carbon monoxide, corrected for ambient CO | [ppm] | laboratory |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record; interpretation flags follow them. Exhaled carbon monoxide of 6 ppm or below is taken as consistent with not smoking. Qualitative results (wound cultures and susceptibilities, nasal MRSA PCR, HIV, hepatitis B and C, FIT) are recorded as narrative.

## Procedures, immunizations, and encounter types

- Incision and drainage: SNOMED CT 446403000 (Incision and drainage of abscess of skin), for the neck carbuncle at intake and the thigh furuncle at the sick visit.
- Smoking cessation counseling: SNOMED CT 225323000 (Smoking cessation education), at intake.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the three focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99396, 99497, 99213 and 10060; CPT is not used as a coded value.
- Immunizations: CVX 140 (Influenza, split virus, trivalent, PF), 216 (PCV20), and 189 (HepB-CpG, dose 1 of 2).
- No known allergy: SNOMED CT 716186003.
