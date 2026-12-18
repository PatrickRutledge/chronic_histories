# Terminology — Grazia Deledda

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link) | ICD-10-CM FY2026 | C50.412 | Malignant neoplasm of upper-outer quadrant of left female breast | S; linked to her documented breast cancer (D) |
| Known at intake | ICD-10-CM FY2026 | Z17.0 | Estrogen receptor positive status [ER+] | S |
| Recorded at the post-surgery review | ICD-10-CM FY2026 | Z79.811 | Long term (current) use of aromatase inhibitors | S |
| Recorded at the post-surgery review | ICD-10-CM FY2026 | M85.80 | Other specified disorders of bone density and structure, unspecified site | S |
| Recorded at the sick visit; resolved at the three-month review | ICD-10-CM FY2026 | J20.9 | Acute bronchitis, unspecified | S |
| Recorded at the three-month review | ICD-10-CM FY2026 | M25.50 | Pain in unspecified joint | S |

No behavioral-health code is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198440 | acetaminophen 500 MG Oral Tablet (after surgery; later as needed for joint aches) |
| 197805 | ibuprofen 400 MG Oral Tablet (five days after each operation) |
| 200064 | letrozole 2.5 MG Oral Tablet |
| 199362 | cholecalciferol 0.025 MG Oral Tablet (1,000 units) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 24323-8 | Comprehensive metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 24331-1 | Lipid panel (organizer) | — | panel |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 62292-8 | 25-hydroxyvitamin D (D2 + D3) | ng/mL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 38267-1 | DXA lumbar spine T-score | {T-score} | imaging |
| 38263-0 | DXA femur (total hip) T-score | {T-score} | imaging |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 72514-3 | Pain severity, 0 to 10 numeric rating (joint pain) | {score} | survey |

Vital signs use 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5 and 59408-5.

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 43204002 | Mammography of bilateral breasts |
| 47079000 | Ultrasonography of breast |
| 432550005 | Core needle biopsy of breast using ultrasound guidance |
| 79841006 | Genetic counseling |
| 392021009 | Lumpectomy of breast |
| 396487001 | Sentinel lymph node biopsy |
| 395165008 | Re-excision of breast for clearance of tumor margins |
| 384682003 | Multidisciplinary care conference |
| 312681000 | Bone density scan |
| 33195004 | External beam radiation therapy procedure |
| 399208008 | Plain X-ray of chest |
| 713603004 | Advance care planning |

## Encounters and other codes

| Use | System | Code | Display |
|---|---|---|---|
| Focused chronic-care visits | SNOMED CT | 390906007 | Follow-up encounter |
| Sick visit | SNOMED CT | 185345009 | Encounter for symptom |
| Adult preventive visit | SNOMED CT | 86013001 | Periodic reevaluation and management of healthy individual |
| Allergy assertion | SNOMED CT | 716186003 | No known allergy |
| Family history relationships | HL7 v3 RoleCode | FTH, MTH, BRO, SIS | father, mother, brother, sister |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 187 | zoster recombinant |
| 189 | HepB-CpG |

Codes were checked against tx.fhir.org (`CodeSystem/$lookup`) and RxNav on December 17, 2026. CPT and HCPCS codes appear only as plain text in billing notes.
