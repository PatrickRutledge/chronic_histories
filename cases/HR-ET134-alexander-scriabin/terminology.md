# Terminology — Alexander Scriabin

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav), the vital-sign codes included, except the family codes FTH and MTH, which were carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| M77.11 | Lateral epicondylitis, right elbow |
| R20.2 | Paresthesia of skin |
| Z87.81 | Personal history of (healed) traumatic fracture |
| R45.82 | Worries |
| R10.13 | Epigastric pain |

M77.11 stands for right lateral elbow tendinopathy, the current name for lateral epicondylitis.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 849431 | naproxen sodium 550 MG Oral Tablet |
| 198051 | omeprazole 20 MG Delayed Release Oral Capsule |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 165 | HPV9 |
| 03 | MMR |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 408870003 | Musculoskeletal care assessment |
| 51110005 | Nerve conduction study |
| 3511000087103 | Plain X-ray of right clavicle |
| 364301000119102 | Detection of Helicobacter pylori antigen in stool |
| 171121004 | HIV screening |
| 413107006 | Hepatitis C screening |
| 171126009 | Tuberculosis screening |
| 713603004 | Advance care planning |

Positive and negative results are recorded as procedures. The PRTEE and pain-free grip are given in text only.

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 716186003 | No known allergy |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 72514-3 | Right arm pain with playing, worst in the past week (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | `{score}` |
| 83174-3 | Maximum grip strength, right (dominant) hand | Grip strength Hand - right Dynamometer | `kg` |
| 83173-5 | Maximum grip strength, left hand | Grip strength Hand - left Dynamometer | `kg` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
| 70274-6 | GAD-7 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | `{score}` |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | `g/dL` |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | `10*3/uL` |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | `10*3/uL` |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | `{score}` |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | `{score}` |
| 8302-2 | Body height | Body height | `cm` |
| 29463-7 | Body weight | Body weight | `kg` |
| 39156-5 | Body mass index (BMI) [Ratio] | Body mass index (BMI) [Ratio] | `kg/m2` |
| 8480-6 | Systolic blood pressure | Systolic blood pressure | `mm[Hg]` |
| 8462-4 | Diastolic blood pressure | Diastolic blood pressure | `mm[Hg]` |
| 8867-4 | Heart rate | Heart rate | `/min` |
| 9279-1 | Respiratory rate | Respiratory rate | `/min` |
| 8310-5 | Body temperature | Body temperature | `Cel` |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | Oxygen saturation in Arterial blood by Pulse oximetry | `%` |

## Encounters (SNOMED CT)

| Code | Display |
|---|---|
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
