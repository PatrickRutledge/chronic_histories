# Terminology — Giosuè Carducci

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S; Synthetic; no blood pressure of hers was ever recorded. |
| PRB-002, resolved | ICD-10-CM FY2026 | O10.019 | Pre-existing essential hypertension complicating pregnancy, unspecified trimester | S; A first pregnancy due in late September is documented. The high blood pressure is synthetic. |
| PRB-003, active | ICD-10-CM FY2026 | D50.8 | Other iron deficiency anemias | S; A reason to eat no animal food is documented. The anemia is synthetic. |
| PRB-004, active | ICD-10-CM FY2026 | R51.9 | Headache, unspecified | S; Recurring headaches at 24 are documented. Their pattern in the modern episode is synthetic. |
| PRB-005, resolved | ICD-10-CM FY2026 | O99.513 | Diseases of the respiratory system complicating pregnancy, third trimester | S; Synthetic sick-visit illness. |
| PRB-005, resolved | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S; Synthetic sick-visit illness. |
| PRB-006, active | ICD-10-CM FY2026 | O10.03 | Pre-existing essential hypertension complicating the puerperium | S; Synthetic; the cause of her real death after childbirth is not known. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198640 | folic acid 0.4 MG Oral Tablet |
| 896758 | labetalol hydrochloride 100 MG Oral Tablet |
| 310325 | ferrous sulfate 325 MG Oral Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 896762 | labetalol hydrochloride 200 MG Oral Tablet |
| 198034 | 24 HR nifedipine 30 MG Extended Release Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 03 | MMR |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268445003 | Ultrasound scan - obstetric |
| 268400002 | 12 lead ECG |
| 312404004 | Antenatal blood tests |
| 171126009 | Tuberculosis screening |
| 117010004 | Urine culture |
| 306005 | Echography of kidney |
| 171149006 | Screening for malignant neoplasm of cervix |
| 713603004 | Advance care planning |
| 271442007 | Fetal anatomy study |
| 241493005 | Ultrasound scan for fetal growth |
| 48782003 | Delivery normal |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 185345009 | Encounter for symptom |
| 716186003 | No known allergy |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 787-2 | MCV [Entitic mean volume] in Red Blood Cells by Automated count |
| 2276-4 | Ferritin [Mass/volume] in Serum or Plasma |
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma |
| 2890-2 | Protein/Creatinine [Mass Ratio] in Urine |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] |
| 1504-0 | Glucose [Mass/volume] in Serum or Plasma --1 hour post 50 g glucose PO |
| 99046-5 | Total score [EPDS] |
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

- D50.8 is used for iron deficiency from diet. O99.019, anemia complicating pregnancy, was checked and is not added, because the problem goes on after the birth.
- J06.9 is paired with O99.513 for the cold in the third trimester.
- The tuberculosis blood test, the infection tests and the urine culture are recorded as procedures with the result in the display.
