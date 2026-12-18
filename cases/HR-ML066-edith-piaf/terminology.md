# Terminology — Édith Piaf

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Problem at intake, active | ICD-10-CM FY2026 | F11.20 | Opioid dependence, uncomplicated | S; linked to her documented morphine dependence (D) and its retrospective reading (R) |
| Problem at intake, active | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; linked to her documented alcohol use (D) |
| Problem at intake, active | ICD-10-CM FY2026 | M05.79 | Rheumatoid arthritis with rheumatoid factor of multiple sites without organ or systems involvement | S; linked to her documented rheumatoid arthritis of the wrists and ankles (D, probable) |
| Presenting finding at intake, resolved at the consultation | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Second code on the same problem | ICD-10-CM FY2026 | R16.0 | Hepatomegaly, not elsewhere classified | S |
| Problem recorded at the consultation | ICD-10-CM FY2026 | K70.2 | Alcoholic fibrosis and sclerosis of liver | S |
| Problem at intake, resolved at the seven-month review | ICD-10-CM FY2026 | Z79.52 | Long term (current) use of systemic steroids | S; linked to her documented cortisone treatment (D, probable) |
| Problem at intake, resolved at the three-month review | ICD-10-CM FY2026 | E55.9 | Vitamin D deficiency, unspecified | S |
| Problem recorded at the sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | B02.9 | Zoster without complications | S |

Alcohol-associated cirrhosis (K70.30) and liver cancer are not coded: they are retrospective readings of her real final illness (CLM-0016, R, disputed) and are absent in the modern episode.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1049683 | oxycodone hydrochloride 10 MG Oral Tablet (prescribed elsewhere; stopped at intake) |
| 1010604 | buprenorphine 8 MG / naloxone 2 MG Sublingual Film (16 mg once daily, then 8 mg twice daily from the sick visit) |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray (4 mg per spray, as needed) |
| 313323 | thiamine 100 MG Oral Tablet |
| 198145, 312617, 198146 | prednisone 10 MG, 5 MG and 2.5 MG Oral Tablet (the taper) |
| 199362 | cholecalciferol 0.025 MG Oral Tablet (1,000 units daily) |
| 198440 | acetaminophen 500 MG Oral Tablet (1,000 mg up to twice daily, at most 2 g a day) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet (666 mg three times daily) |
| 979092 | hydroxychloroquine sulfate 200 MG Oral Tablet (200 mg daily) |
| 1653223 | 1 ML etanercept 50 MG/ML Auto-Injector (50 mg weekly; held for shingles, then restarted) |
| 313564 | valacyclovir 1000 MG Oral Tablet (1 g three times daily for seven days) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cells, platelets | g/dL, fL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 24325-3 | Hepatic function panel (organizer) | — | panel |
| 1920-8, 1742-6, 6768-6 | AST, ALT, alkaline phosphatase | U/L | laboratory |
| 1975-2, 1751-7 | Total bilirubin, albumin | mg/dL, g/dL | laboratory |
| 2324-2 | GGT | U/L | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 1988-5, 30341-2 | CRP, ESR | mg/L, mm/h | laboratory |
| 11572-5, 53027-9 | Rheumatoid factor, anti-CCP antibody | [IU]/mL, U/mL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 62292-8 | 25-hydroxyvitamin D | ng/mL | laboratory |
| 2276-4, 2502-3 | Ferritin, transferrin saturation | ng/mL, % | laboratory |
| 74661-0 | Phosphatidylethanol (PEth) | ng/mL | laboratory |
| 2143-6 | Cortisol, 8 am | ug/dL | laboratory |
| 44261-6 | PHQ-9 | {score} | survey |
| 70274-6, 75626-2, 82667-7 | GAD-7, AUDIT-C, DAST-10 | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. CDAI, HAQ-DI, COWS, CIWA-Ar and the C-SSRS screener are given in note text, not as coded observations.

## Procedures, immunizations, and encounter types

- Urine drug test: SNOMED CT 314077000 (Drugs of abuse urine screening test), at intake; later tests are in the monitoring tables.
- Hepatitis B serology: 171122006 (Hepatitis B screening); hepatitis C antibody: 413107006 (Hepatitis C screening); HIV: 171121004 (HIV screening); interferon-gamma release assay: 35140007 (Interferon gamma assay); all at intake, all negative.
- Hand radiographs: 713027003 (Plain X-ray of hand); foot radiographs: 426581005 (Plain X-ray of bilateral feet); at intake.
- Abdominal ultrasound: 45036003 (Ultrasonography of abdomen), on the consultation day.
- Transient elastography: 441491005 (Ultrasound elastography of liver), on the consultation day and at seven months.
- Retinal examination: 700070005 (Optical coherence tomography of retina), between the six-week and three-month visits.
- Bone density: 241686001 (Dual energy X-ray absorptiometry), at seven months.
- HPV test: 35904009 (Human papillomavirus DNA detection), at the preventive visit.
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. CPT and HCPCS codes appear only in plain text.
- Immunizations: CVX 115 (Tdap, past record), 216 (PCV20), 189 (HepB-CpG, two doses), 52 (Hep A, adult, dose 1), 187 (zoster recombinant, two doses), 140 (Influenza, split virus, trivalent, PF) and 309 (COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL).
- No known allergy: SNOMED CT 716186003.
