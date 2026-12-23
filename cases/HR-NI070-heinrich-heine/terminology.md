# Terminology — Heinrich Heine

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 23, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | G35.D | Multiple sclerosis, unspecified | S; linked to documented paralysis (D) |
| PRB-002, active | ICD-10-CM FY2026 | M62.838 | Other muscle spasm | S; painful cramps documented (D); grading synthetic |
| PRB-003, active | ICD-10-CM FY2026 | G89.29 | Other chronic pain | S; pain documented (D) |
| PRB-004, active | ICD-10-CM FY2026 | Z79.891 | Long term (current) use of opiate analgesic | S; opium and morphine documented (D); doses synthetic |
| PRB-005, resolved | ICD-10-CM FY2026 | L89.152 | Pressure ulcer of sacral region, stage 2 | S |
| PRB-006, active | ICD-10-CM FY2026 | H02.403 | Unspecified ptosis of bilateral eyelids | S; drooping eyelids documented (D) |
| PRB-007, active | ICD-10-CM FY2026 | K59.03 | Drug induced constipation | S |
| PRB-008, active | ICD-10-CM FY2026 | Z74.01 | Bed confinement status | S; life in bed documented (D) |
| PRB-009, active | ICD-10-CM FY2026 | G35.C2 | Non-active secondary progressive multiple sclerosis | S; multiple sclerosis in the historical person is disputed (R) |
| PRB-010, active | ICD-10-CM FY2026 | Z96.89 | Presence of other specified functional implants | S |
| PRB-011, resolved | ICD-10-CM FY2026 | K56.41 | Fecal impaction | S |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197392 | baclofen 20 MG Oral Tablet |
| 891888 | morphine sulfate 30 MG Extended Release Oral Tablet |
| 892582 | morphine sulfate 15 MG Oral Tablet |
| 891881 | morphine sulfate 15 MG Extended Release Oral Tablet |
| 1725059 | naloxone hydrochloride 40 MG/ML Nasal Spray |
| 876193 | polyethylene glycol 3350 17000 MG Powder for Oral Solution |
| 312935 | sennosides, USP 8.6 MG Oral Tablet |
| 596930 | duloxetine 30 MG Delayed Release Oral Capsule |
| 596934 | duloxetine 60 MG Delayed Release Oral Capsule |
| 198509 | bisacodyl 10 MG Rectal Suppository |
| 199362 | cholecalciferol 0.025 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 189 | HepB-CpG |
| 187 | zoster recombinant |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 374971000119102 | Treponema pallidum antibody by screening enzyme immunoassay |
| 225392000 | Assessment of risk of pressure injury |
| 1290000005 | Assessment using Gugging Swallowing Screen |
| 440450002 | MRI of brain and cervical spinal cord |
| 25084003 | Therapeutic spinal puncture |
| 1156726008 | Implantation of intrathecal implantable infusion pump |
| 168702005 | Plain X-ray of abdomen |
| 313280002 | Manual evacuation of feces from rectum |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 171121004 | HIV screening |
| 713603004 | Advance care planning |

The screening dose is coded as a therapeutic spinal puncture (25084003), since no code for an intrathecal baclofen test dose was found.

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Results (LOINC 2.81)

| Code | Display | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 1751-7 | Albumin [Mass/volume] in Serum or Plasma | g/dL | laboratory |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 1989-3 | 25-hydroxyvitamin D3 [Mass/volume] in Serum or Plasma | ng/mL | laboratory |
| 77307-7 | Lead [Mass/volume] in Venous blood | ug/dL | laboratory |
| 11034-6 | Acetylcholine receptor binding Ab [Moles/volume] in Serum | nmol/L | laboratory |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 91147-9 | Mean score [PEG] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |
| 2157-6 | Creatine kinase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |

Qualitative results (treponemal antibody, hepatitis B and C, HIV) are recorded with the procedures; the stool test for bowel cancer, Ashworth, Braden and EDSS scores are given in text. Thyrotropin is reported in m[IU]/L, as in other records.
