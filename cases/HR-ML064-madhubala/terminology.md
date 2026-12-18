# Terminology — Madhubala

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem at intake, the reason for the consultation; resolved at the six-month review | ICD-10-CM FY2026 | R06.09 | Other forms of dyspnea | S |
| Presenting finding at intake, resolved at the consultation | ICD-10-CM FY2026 | R01.1 | Cardiac murmur, unspecified | S |
| Presenting problem at intake, resolved at the consultation | ICD-10-CM FY2026 | R04.2 | Hemoptysis | S; echoes her documented faint with blood brought up on a film set (D) |
| Second code on the same problem | ICD-10-CM FY2026 | R55 | Syncope and collapse | S |
| Problem recorded at the consultation, resolved at the six-week visit after repair | ICD-10-CM FY2026 | Q21.0 | Ventricular septal defect | S; linked to her documented hole in the heart, named by her biographers as a ventricular septal defect (D, probable) |
| Problem recorded at the six-week visit | ICD-10-CM FY2026 | Z87.74 | Personal history of (corrected) congenital malformations of heart and circulatory system | S |
| Problem recorded at the six-week visit | ICD-10-CM FY2026 | I45.10 | Unspecified right bundle-branch block | S |
| Problem recorded at the results visit | ICD-10-CM FY2026 | Z30.017 | Encounter for initial prescription of implantable subdermal contraceptive | S |
| Problem recorded at the sick visit, resolved at the preventive visit | ICD-10-CM FY2026 | K03.81 | Cracked tooth | S |

Eisenmenger syndrome (I27.83) is not coded: it is a retrospective possibility for her real illness (CLM-0014, R) and is absent in the modern episode.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 389221 | etonogestrel 68 MG Drug Implant (contraceptive implant, from the results visit) |
| 198440 | acetaminophen 500 MG Oral Tablet (1000 mg every six hours as needed after surgery) |
| 308191 | amoxicillin 500 MG Oral Capsule (2 g once before dental treatment) |
| 197805 | ibuprofen 400 MG Oral Tablet (every eight hours as needed for up to five days) |
| 198640 | folic acid 0.4 MG Oral Tablet (one daily) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cells, platelets | g/dL, 10*3/uL | laboratory |
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3 | Sodium, potassium | mmol/L | laboratory |
| 2160-0, 98979-8, 2345-7 | Creatinine, eGFR (CKD-EPI 2021), glucose | mg/dL, mL/min/{1.73_m2} | laboratory |
| 33762-6 | NT-proBNP | pg/mL | laboratory |
| 3016-3 | TSH | m[IU]/L | laboratory |
| 2276-4 | Ferritin | ng/mL | laboratory |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | % | imaging |
| 44261-6, 55758-7 | PHQ-9, PHQ-2 | {score} | survey |
| 70274-6, 75626-2 | GAD-7, AUDIT-C | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record; interpretation flags follow them. Qualitative results (urine pregnancy tests, cervical cytology, HIV and hepatitis C tests) are recorded as narrative. Echocardiographic, MRI and catheterization measurements other than the ejection fraction are given in the procedure text.

## Procedures, immunizations, and encounter types

- 12-lead ECG: SNOMED CT 268400002 (12 lead ECG), at intake, six weeks and six months.
- Chest X-ray: SNOMED CT 399208008 (Plain X-ray of chest), at intake.
- Echocardiogram: SNOMED CT 473381003 (Transthoracic echocardiography for congenital heart disease), at the consultation, six weeks and six months.
- Cardiac MRI: SNOMED CT 241620005 (Cardiac MRI), between the consultation and the results visit.
- Catheterization: SNOMED CT 34975003 (Catheterization of both left and right heart), the same day as the MRI.
- Contraceptive implant: SNOMED CT 150861000119103 (Insertion of subcutaneous contraceptive done); no more specific insertion procedure concept was found on the terminology server.
- Surgical repair: SNOMED CT 89814007 (Repair of ventricular septal defect with prosthesis).
- Encounter types: SNOMED CT 390906007 (follow-up encounter) for the four focused chronic-care visits, 86013001 (periodic reevaluation and management of healthy individual) for the preventive visit, and 185345009 (encounter for symptom) for the sick visit. The services are named in plain text as CPT 99395, 99497, 90651, 90471 and 99213; CPT is not used as a coded value.
- Immunizations: CVX 115 (Tdap, school record), 165 (HPV9, doses 1 and 2), 140 (Influenza, split virus, trivalent, PF) and 309 (COVID-19, mRNA, LNP-S, PF, tris-sucrose, 30 mcg/0.3 mL).
- No known allergy: SNOMED CT 716186003.
- Family history relationship: HL7 v3 RoleCode BRO (brother).

## Vital signs

The seven visits use LOINC 8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, and 59408-5 with UCUM units.

## Review note

Codes were checked against the public terminology server and NLM RxNav on December 17, 2026. They do not imply that Madhubala received these diagnoses, tests, or medications during her lifetime.
