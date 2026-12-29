# Terminology — Matilde Hidalgo

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

All codes were checked on December 28, 2026: ICD-10-CM, LOINC, SNOMED CT and CVX with tx.fhir.org CodeSystem/$lookup, RxNorm with RxNav. Displays are the server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| PRB-001, active | ICD-10-CM FY2026 | G45.9 | Transient cerebral ischemic attack, unspecified | S; Synthetic. No warning attack before the documented stroke is recorded in any source. |
| PRB-002, resolved | ICD-10-CM FY2026 | G45.3 | Amaurosis fugax | S; Synthetic presenting symptom, explained at the second visit by the narrowed left carotid artery. |
| PRB-003, active | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S; Synthetic; no blood pressure reading of hers was found. |
| PRB-004, active | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S; Synthetic; no cholesterol reading of hers was found. |
| PRB-005, active | ICD-10-CM FY2026 | I65.22 | Occlusion and stenosis of left carotid artery | S; Synthetic. The cause of her documented stroke is not known. |
| PRB-006, resolved | ICD-10-CM FY2026 | N30.00 | Acute cystitis without hematuria | S; Synthetic sick-visit illness. |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 197361 | amlodipine 5 MG Oral Tablet |
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 309362 | clopidogrel 75 MG Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 314076 | lisinopril 10 MG Oral Tablet |
| 314077 | lisinopril 20 MG Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 808917 | fosfomycin 3000 MG Granules for Oral Solution |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 135 | Influenza, high-dose, trivalent, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 816077007 | MRI of brain |
| 417986000 | CT angiography of carotid artery with contrast |
| 433236007 | Transthoracic echocardiography |
| 66951008 | Carotid endarterectomy |
| 1178979003 | Duplex ultrasonography of bilateral carotid arteries |
| 713603004 | Advance care planning |

## Encounters and allergy (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |
| 716186003 | No known allergy |

## Observations and vital signs (LOINC)

| Code | Display |
|---|---|
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M |
| 718-7 | Hemoglobin [Mass/volume] in Blood |
| 777-3 | Platelets [#/volume] in Blood by Automated count |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine |
| 43583-4 | Lipoprotein a [Moles/volume] in Serum or Plasma |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] |
| 72172-0 | Total score [MoCA] |
| 75859-9 | Modified rankin scale |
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

- G45.9 is kept for the attack because the carotid cause was not known at the first visit; G45.1 (Carotid artery syndrome) would be more specific afterwards.
- G45.9 stays active as the reason for the vascular surgery visit and for lifelong prevention.
- I65.22 stays active after surgery, because the artery is followed by ultrasound and the disease of the arteries is not cured.
