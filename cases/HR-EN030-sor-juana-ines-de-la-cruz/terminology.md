# Terminology — Sor Juana Inés de la Cruz

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, resolved | ICD-10-CM FY2026 | R50.9 | Fever, unspecified | S; Synthetic illness. It is not a claim about the illness that killed her. |
| PRB-001, resolved | ICD-10-CM FY2026 | R51.9 | Headache, unspecified | S; Synthetic illness. It is not a claim about the illness that killed her. |
| PRB-001, resolved | ICD-10-CM FY2026 | R21 | Rash and other nonspecific skin eruption | S; Synthetic illness. It is not a claim about the illness that killed her. |
| PRB-002, active | ICD-10-CM FY2026 | Z20.818 | Contact with and (suspected) exposure to other bacterial communicable diseases | S; Life in a large shared house is documented. The fleas, the rats, the cats and the two other fevers are synthetic. |
| PRB-003, active | ICD-10-CM FY2026 | R10.13 | Epigastric pain | S; One grave stomach complaint is documented. The recurring pain is synthetic. |
| PRB-004, resolved | ICD-10-CM FY2026 | D69.6 | Thrombocytopenia, unspecified | S; Synthetic laboratory findings. |
| PRB-004, resolved | ICD-10-CM FY2026 | E87.1 | Hypo-osmolality and hyponatremia | S; Synthetic laboratory findings. |
| PRB-004, resolved | ICD-10-CM FY2026 | R74.01 | Elevation of levels of liver transaminase levels | S; Synthetic laboratory findings. |
| PRB-005, resolved | ICD-10-CM FY2026 | K20.80 | Other esophagitis without bleeding | S; Synthetic drug injury. |
| PRB-005, resolved | ICD-10-CM FY2026 | T36.4X5A | Adverse effect of tetracyclines, initial encounter | S; Synthetic drug injury. |
| PRB-006, resolved | ICD-10-CM FY2026 | A75.2 | Typhus fever due to Rickettsia typhi | S; Synthetic diagnosis. The cause of her real death is not known. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1649990 | doxycycline monohydrate 100 MG Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 308907 | calcium carbonate 500 MG Chewable Tablet |
| 1650030 | doxycycline monohydrate 5 MG/ML Oral Suspension |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 82078001 | Collection of blood specimen for laboratory |
| 312880001 | Taking throat swab |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool |
| 700152009 | Human papilloma virus screening |
| 413107006 | Hepatitis C screening |
| 171126009 | Tuberculosis screening |
| 268400002 | 12 lead ECG |
| 713603004 | Advance care planning |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 1920-8 | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma |
| 5324-9 | Rickettsia typhi IgG Ab [Titer] in Serum by Immunofluorescence |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 8302-2 | Body height |
| 29463-7 | Body weight |
| 39156-5 | Body mass index (BMI) [Ratio] |
| 8480-6 | Systolic blood pressure |
| 8462-4 | Diastolic blood pressure |
| 8867-4 | Heart rate |
| 9279-1 | Respiratory rate |
| 8310-5 | Body temperature |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry |

## Notes

- A75.2 is recorded only from the visit at which the second antibody test confirmed it. A75.1, recrudescent typhus, was checked and is not used.
- Z20.818 is used for the exposure because rickettsiae are bacteria.
- R10.13 is used for the stomach pain; K30, functional dyspepsia, was checked and is not used, because no endoscopy was done.
- K20.80 is paired with T36.4X5A for the gullet injury.
- The antibody titer is stored as the number after 1 to, with the unit {titer}.
- Tests with a positive or negative result are recorded as procedures or in note text.
