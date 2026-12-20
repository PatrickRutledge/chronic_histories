# Terminology — Edgar Degas

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | H54.2X21 | Low vision right eye category 2, low vision left eye category 1 | S; linked to his documented loss of central vision (D) and the acuity estimates (R) |
| Active problem | ICD-10-CM FY2026 | H53.143 | Visual discomfort, bilateral | S; linked to his documented light sensitivity (D) |
| Presenting finding, resolved at the two-week visit | ICD-10-CM FY2026 | H53.413 | Scotoma involving central area, bilateral | S |
| From the retina consultation | ICD-10-CM FY2026 | H35.53 | Other dystrophies primarily involving the sensory retina | S; one of the retrospective views of his disease (R) |
| Presenting finding, resolved at the two-week visit | ICD-10-CM FY2026 | R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | S |
| From the two-week visit | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Sick visit, resolved at the three-month review | ICD-10-CM FY2026 | S93.491A | Sprain of other ligament of right ankle, initial encounter | S |

## Family history

| System | Code | Display |
|---|---|---|
| HL7 v3 RoleCode | MCOUSN | maternal cousin |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 855633 | diclofenac sodium 0.01 MG/MG Topical Gel (1 percent gel, two weeks after the sprain) |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed after the sprain) |
| 314076 | lisinopril 10 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 79876-9 | Visual acuity best corrected Right eye by ETDRS eye chart | consultation, six-month review (unit {letters}) |
| 79877-7 | Visual acuity best corrected Left eye by ETDRS eye chart | consultation, six-month review (unit {letters}) |
| 79892-6 | Right eye Intraocular pressure | consultation |
| 79893-4 | Left eye Intraocular pressure | consultation |
| 79827-2 | Contrast sensitivity [Log Inverse Percent] of Right eye by Pelli-Robson eye chart | consultation (unit {logCS}) |
| 79828-0 | Contrast sensitivity [Log Inverse Percent] of Left eye by Pelli-Robson eye chart | consultation (unit {logCS}) |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | intake |
| 718-7 | Hemoglobin [Mass/volume] in Blood | intake |
| 777-3 | Platelets [#/volume] in Blood by Automated count | intake |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | intake |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | intake, three-month review, preventive visit |
| 2028-9 | Carbon dioxide, total [Moles/volume] in Serum or Plasma | intake |
| 3094-0 | Urea nitrogen [Mass/volume] in Serum or Plasma | intake |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | intake, three-month review, preventive visit |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | intake, three-month review, preventive visit |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | intake |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | intake |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | intake |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | intake |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | intake |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | intake |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | intake |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | intake |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | intake (unit m[IU]/L) |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | sick visit, three-month review |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | intake, three-month review, six-month review |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | preventive visit |
| 75626-2 | Total score [AUDIT-C] | intake, preventive visit |

Vital signs use the nine LOINC codes of the model records. Syphilis, HIV, hepatitis C and hepatitis B results are qualitative and appear as a procedure or in text. The PREVENT and pooled-cohort risk estimates, the OCT thickness, the electroretinogram amplitudes and the NEI VFQ-25 scores are given in text.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 40675008 | Serologic test for syphilis |
| 700070005 | Optical coherence tomography of retina |
| 1145354004 | Fundus autofluorescence imaging |
| 1363538008 | Wide field digital imaging of retina |
| 6615001 | Electroretinography |
| 86944008 | Visual field study |
| 7510005 | Color vision examination |
| 405825005 | Molecular genetic test |
| 79841006 | Genetic counseling |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

Codes were checked on December 19, 2026, with tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX, HL7 RoleCode) and RxNav (RxNorm). CPT 99213, 99396 and 99497 appear only as plain text in the billing notes.
