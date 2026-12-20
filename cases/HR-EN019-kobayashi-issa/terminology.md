# Terminology — Kobayashi Issa

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Active problem (reason for the referral) | ICD-10-CM FY2026 | I69.320 | Aphasia following cerebral infarction | S; linked to his documented second chūfū with lasting speech difficulty (D) |
| Active problem (reason for the referral) | ICD-10-CM FY2026 | I69.351 | Hemiplegia and hemiparesis following cerebral infarction affecting right dominant side | S; linked to the documented palsy and lasting difficulty in walking (D) |
| Active problem | ICD-10-CM FY2026 | I65.22 | Occlusion and stenosis of left carotid artery | S |
| Active problem | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Active problem | ICD-10-CM FY2026 | E78.00 | Pure hypercholesterolemia, unspecified | S |
| From the sick visit, resolved at the six-month review | ICD-10-CM FY2026 | S93.402A | Sprain of unspecified ligament of left ankle, initial encounter | S |

The stroke is coded by its sequelae (I69.320 for the aphasia and I69.351 for the weakness) rather than as acute cerebral infarction (I63), because the first visit is 16 weeks after the stroke. The carotid stenosis keeps its own code (I65.22) because it remains under surveillance after endarterectomy; the right carotid artery's lesser stenosis is described in the problem text only. No external-cause code is added for the fall.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 979485 | losartan potassium 25 MG Oral Tablet (first visit to the consultation day) |
| 979492 | losartan potassium 50 MG Oral Tablet (from the consultation day) |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed, sick visit to the six-month review) |

Tenecteplase in hospital is described in the procedure text, not as a medication of this episode.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 187 | zoster recombinant (dose 1 at the preventive visit, dose 2 at the care-plan review) |
| 140 | Influenza, split virus, trivalent, PF |

## Observations (LOINC 2.81)

| Code | Display | Visits |
|---|---|---|
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | first visit, consultation day, sick visit, care-plan review |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | first visit, consultation day, sick visit, care-plan review |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | first visit, consultation day, sick visit, care-plan review |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | first visit, consultation day, sick visit, care-plan review |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | first visit |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | first visit, six-month and care-plan reviews |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | first visit, six-month and care-plan reviews |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | first visit, six-month and care-plan reviews |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | first visit, six-month and care-plan reviews |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | first visit, care-plan review |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | first visit, six-month and care-plan reviews |
| 10835-7 | Lipoprotein a [Mass/volume] in Serum or Plasma | first visit |
| 83174-3 | Grip strength Hand - right Dynamometer | first visit, six-month, ten-month and care-plan reviews |
| 83173-5 | Grip strength Hand - left Dynamometer | first visit, six-month, ten-month and care-plan reviews |
| 104047-6 | 10-meter walking distance [Time] | first visit, six-month, ten-month and care-plan reviews |
| 72089-6 | Total score [NIH Stroke Scale] | first visit |
| 75859-9 | Modified rankin scale | first visit, six-month and care-plan reviews |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | first visit, six-month and care-plan reviews |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | preventive visit |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | first visit, six-month and care-plan reviews |
| 75626-2 | Total score [AUDIT-C] | first visit |

Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5). The Modified Ashworth Scale, Timed Up and Go, the STOP-Bang questions, Raven's Coloured Progressive Matrices, picture naming and the home sleep apnea test result have no observation here and are given in note text. The MoCA is not used because aphasia would lower its score. The questionnaires were given with supported communication (read aloud in Japanese through the interpreter, with yes-or-no and pointing responses), which the notes record.

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 383371000119108 | CT of head without contrast (hospital, before the first visit) |
| 702430003 | CT angiography of head and neck with contrast (hospital) |
| 816077007 | MRI of brain (hospital) |
| 433236007 | Transthoracic echocardiography (hospital) |
| 175367001 | Endarterectomy and patch repair of carotid artery (hospital) |
| 268400002 | 12 lead ECG |
| 1178979003 | Duplex ultrasonography of bilateral carotid arteries (consultation day and ten-month review) |
| 716186003 | No known allergy |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |

Codes were checked on December 19, 2026, with tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm). CPT 99214, 99396 and 99497 appear only as plain text in billing notes.
