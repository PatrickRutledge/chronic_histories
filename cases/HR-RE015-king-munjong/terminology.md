# Terminology — King Munjong

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Problem | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001 | ICD-10-CM FY2026 | L02.212 | Cutaneous abscess of back [any part, except buttock and flank] | S |
| PRB-002 | ICD-10-CM FY2026 | Z87.2 | Personal history of diseases of the skin and subcutaneous tissue | S |
| PRB-003 | ICD-10-CM FY2026 | R22.2 | Localized swelling, mass and lump, trunk | S |
| PRB-004 | ICD-10-CM FY2026 | L72.0 | Epidermal cyst | S |
| PRB-005 | ICD-10-CM FY2026 | Z63.4 | Disappearance and death of family member | S |
| PRB-006 | ICD-10-CM FY2026 | E66.3 | Overweight | S |
| PRB-006 | ICD-10-CM FY2026 | Z68.26 | Body mass index [BMI] 26.0-26.9, adult | S |
| PRB-007 | ICD-10-CM FY2026 | K64.5 | Perianal venous thrombosis | S |
| PRB-008 | ICD-10-CM FY2026 | L02.222 | Furuncle of back [any part, except buttock and flank] | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198335 | sulfamethoxazole 800 MG / trimethoprim 160 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 309114 | cephalexin 500 MG Oral Capsule |
| 311878 | mupirocin 0.02 MG/MG Nasal Ointment |
| 2587890 | chlorhexidine gluconate 40 MG/ML Topical Solution |
| 1543069 | lidocaine 0.05 MG/MG Topical Ointment |
| 824586 | psyllium 3400 MG Powder for Oral Suspension |

## Results (LOINC 2.81)

| Code | Measure | Unit |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 75626-2 | Total score [AUDIT-C] | {score} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. Qualitative results (wound culture, nasal swab, HIV, laboratory report on the cyst) are recorded as narrative.

## Procedures, immunizations, and encounter types

- PROC-001: SNOMED CT 711314004 (Ultrasonography of soft tissues of back).
- PROC-002: SNOMED CT 446403000 (Incision and drainage of abscess of skin).
- PROC-003: SNOMED CT 312882009 (Taking nasal swab).
- PROC-004: SNOMED CT 241514000 (Ultrasonography of soft tissue mass).
- PROC-005: SNOMED CT 300589005 (Excision of sebaceous cyst).
- IMM-001: CVX 140 (Influenza, split virus, trivalent, PF).
- IMM-002: CVX 115 (Tdap).
- Encounter types: SNOMED CT 390906007 (follow-up encounter), 86013001 (periodic reevaluation and management of healthy individual) and 185345009 (encounter for symptom). CPT appears only as plain text.
- No known allergy: SNOMED CT 716186003.
- Family history relationship: HL7 v3 RoleCode NFTH (natural father).

## Vital signs

The six visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.
