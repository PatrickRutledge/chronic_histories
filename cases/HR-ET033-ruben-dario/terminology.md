# Terminology — Rubén Darío

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link); reason for the referral | ICD-10-CM FY2026 | F10.20 | Alcohol dependence, uncomplicated | S; linked to his documented heavy drinking (D) and its retrospective reading as alcohol use disorder (R) |
| Presenting problem; resolved at the second visit | ICD-10-CM FY2026 | F10.230 | Alcohol dependence with withdrawal, uncomplicated | S |
| Presenting finding; resolved (superseded) at the diagnosis visit | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S |
| Recorded at the diagnosis visit (both_with_link) | ICD-10-CM FY2026 | K70.30 | Alcoholic cirrhosis of liver without ascites | S; linked to his documented death from atrophic cirrhosis (D) and its attribution to alcohol (R) |
| Recorded at the sick visit; resolved | ICD-10-CM FY2026 | J18.9 | Pneumonia, unspecified organism | S |

F10.20 is an F-code other than F17, so `clinical.safety_assessment` is present, with the 988 Suicide & Crisis Lifeline in the plan and safety reviewed at every later visit.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 310431 | gabapentin 300 MG Oral Capsule (five-day withdrawal schedule) |
| 313324 | thiamine hydrochloride 100 MG/ML Injectable Solution (one clinic dose) |
| 313323 | thiamine 100 MG Oral Tablet |
| 310410 | folic acid 1 MG Oral Tablet |
| 198741 | magnesium oxide 400 MG Oral Tablet (two weeks) |
| 835726 | acamprosate calcium 333 MG Delayed Release Oral Tablet |
| 200031 | carvedilol 6.25 MG Oral Tablet (once daily, then twice daily) |
| 562508 | amoxicillin 875 MG / clavulanate 125 MG Oral Tablet |
| 1650143 | doxycycline hyclate 100 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 787-2, 6690-2, 777-3 | Hemoglobin, MCV, white cell count, platelets | g/dL, fL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 2160-0, 98979-8 | Sodium, potassium, glucose, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1920-8, 1742-6, 6768-6, 1975-2, 1751-7 | AST, ALT, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 2324-2 | Gamma glutamyl transferase | U/L | laboratory |
| 6301-6 | INR | {INR} | laboratory |
| 19123-9, 2777-1 | Magnesium, phosphate | mg/dL | laboratory |
| 2284-8, 2132-9 | Folate, vitamin B12 | ng/mL, pg/mL | laboratory |
| 74661-0 | Phosphatidylethanol (PEth), blood | ng/mL | laboratory |
| 1834-1 | Alpha-1-fetoprotein | ng/mL | laboratory |
| 77615-3 | Liver stiffness by transient elastography | kPa | imaging |
| 4548-4 | HbA1c | % | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 75624-7 | AUDIT total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |

Reference ranges are typical adult male ranges chosen for the teaching record. The PEth range text follows the usual cut points (below 20, 20 to 200, above 200 ng/mL), and the liver stiffness text the Baveno VII cut points. CIWA-Ar, PAWSS, the C-SSRS screener, CRB-65, FIB-4, Child-Pugh and MELD scores, the hepatitis and HIV tests and the fecal immunochemical test are recorded in note text: they have no LOINC code used here or are qualitative.

## Procedures, immunizations, and encounter types

- Procedures (SNOMED CT): Measurement of Hepatitis B surface antigen and Hepatitis C antibody 444305006 (the viral hepatitis tests, with hepatitis B antibodies and hepatitis A IgG in text); HIV-1/HIV-2 antigen/antibody combination immunoassay 710311002; Ultrasonography of abdomen 45036003 (baseline and six-month surveillance); Plain X-ray of chest 399208008; Advance care planning 713603004.
- Immunizations (CVX): Influenza, split virus, trivalent, PF 140 (two seasons); HepB-CpG 189 (two doses); Hep A, adult 52 (two doses); Pneumococcal conjugate PCV20 216; Tdap 115.
- Allergy: No known allergy, SNOMED CT 716186003.
- Encounter types (SNOMED CT): Follow-up encounter 390906007 (focused chronic-care visits); Encounter for symptom 185345009 (sick visit); Periodic reevaluation and management of healthy individual 86013001 (periodic adult preventive visit).
- Family history relationship: HL7 v3 RoleCode FTH (father).

All codes were checked on 17 December 2026: ICD-10-CM, SNOMED CT, LOINC and CVX with tx.fhir.org `CodeSystem/$lookup`, and RxNorm with RxNav (`rxcui.json` with `search=0` and `properties.json`). Displays are the exact server displays. HCPCS and CPT codes appear only as plain text in billing notes.
