# Terminology — Katsushika Hokusai

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | I69.331 | Monoplegia of upper limb following cerebral infarction affecting right dominant side | S; linked to his documented chūfū in his late sixties (D) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | I66.02 | Occlusion and stenosis of left middle cerebral artery | S |
| Active problem | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Active problem | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| Active problem | ICD-10-CM FY2026 | R73.03 | Prediabetes | S |
| From the sick visit, resolved at the three-month review | ICD-10-CM FY2026 | T46.4X5A | Adverse effect of angiotensin-converting-enzyme inhibitors, initial encounter | S |

The stroke is coded as its sequela (I69.331) rather than as acute cerebral infarction (I63), because the first visit follows discharge from hospital and the residual deficit is weakness of the dominant upper limb.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 212033 | aspirin 325 MG Oral Tablet |
| 309362 | clopidogrel 75 MG Oral Tablet (90 days; 300 mg loading dose in hospital) |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet (during dual antiplatelet therapy) |
| 314076 | lisinopril 10 MG Oral Tablet (stopped at the sick visit) |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |

The yuzu and sake syrup he makes at home is not a medication product and is recorded in the social history only.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 135 | Influenza, high-dose, trivalent, PF |
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 187 | zoster recombinant |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | first visit |
| 718-7 | Hemoglobin [Mass/volume] in Blood | first visit |
| 777-3 | Platelets [#/volume] in Blood by Automated count | first visit |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | first visit, one-week, three-month and care-plan reviews |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | first visit, one-week, three-month and care-plan reviews |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | first visit, one-week, three-month and care-plan reviews |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | first visit, one-week, three-month and care-plan reviews |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | first visit |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | first visit, three-month review |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | first visit, six-week and care-plan reviews |
| 10835-7 | Lipoprotein a [Mass/volume] in Serum or Plasma | first visit |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | six-week and three-month reviews |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | six-week and three-month reviews |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | six-week and three-month reviews |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | six-week and three-month reviews |
| 83174-3 | Grip strength Hand - right Dynamometer | first visit, six-week, three-month and care-plan reviews |
| 83173-5 | Grip strength Hand - left Dynamometer | first visit, six-week, three-month and care-plan reviews |
| 72089-6 | Total score [NIH Stroke Scale] | first visit, consultation day, three-month review |
| 75859-9 | Modified rankin scale | first visit, three-month and care-plan reviews |
| 72172-0 | Total score [MoCA] | three-month review |
| 72233-0 | Total score [Mini-Cog] | wellness visit |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | first visit, six-week, three-month and care-plan reviews |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | wellness visit |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | first visit, three-month and care-plan reviews |
| 75626-2 | Total score [AUDIT-C] | first visit |

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5). The Nine-Hole Peg Test, STOP-Bang and Timed Up and Go have no LOINC code used here and are given in note text.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 383371000119108 | CT of head without contrast (hospital, before the first visit) |
| 702430003 | CT angiography of head and neck with contrast (hospital) |
| 816077007 | MRI of brain (hospital) |
| 433236007 | Transthoracic echocardiography (hospital) |
| 268400002 | 12 lead ECG |
| 770913006 | MRI of blood vessel wall with contrast (consultation) |
| 427047002 | Holter extended electrocardiographic recording (14-day ECG patch) |
| 1363526004 | Type 4 home sleep apnea test |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |

Codes were checked on December 19, 2026, with tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm). CPT 99213 and 99497 and HCPCS G0439 appear only as plain text in billing notes.
