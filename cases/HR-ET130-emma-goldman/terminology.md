# Terminology — Emma Goldman

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All were looked up on January 1, 2027 (tx.fhir.org or RxNav), the vital-sign codes included, except the family code NBRO, which was carried over from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| I69.320 | Aphasia following cerebral infarction |
| I69.351 | Hemiplegia and hemiparesis following cerebral infarction affecting right dominant side |
| I66.02 | Occlusion and stenosis of left middle cerebral artery |
| F06.31 | Mood disorder due to known physiological condition with depressive features |
| I10 | Essential (primary) hypertension |
| E11.9 | Type 2 diabetes mellitus without complications |
| E78.00 | Pure hypercholesterolemia, unspecified |
| M25.511 | Pain in right shoulder |
| R23.3 | Spontaneous ecchymoses |
| K04.7 | Periapical abscess without sinus |

I69.320 and I69.351 stand for the lasting effects of the stroke on speech and on the right side; I66.02 stands for the narrowed artery that caused it. F06.31 is depression that follows a brain disease. R23.3 stands for the bruising while clopidogrel was taken too long.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198467 | aspirin 325 MG Delayed Release Oral Tablet |
| 309362 | clopidogrel 75 MG Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 861007 | metformin hydrochloride 500 MG Oral Tablet |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet |
| 314076 | lisinopril 10 MG Oral Tablet |
| 312940 | sertraline 25 MG Oral Tablet |
| 312941 | sertraline 50 MG Oral Tablet |
| 314077 | lisinopril 20 MG Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 816077007 | MRI of brain |
| 29303009 | Electrocardiographic procedure |
| 84728005 | Neurological examination |
| 413107006 | Hepatitis C screening |
| 713603004 | Advance care planning |
| 312681000 | Bone density scan |
| 24623002 | Screening mammography |

Scan reports and negative tests are recorded as procedures. Picture counts, walking times and the SADQ-H10 are given in text only.

## Allergy (SNOMED CT)

| Code | Display |
|---|---|
| 373529000 | Morphine |
| 24199005 | Feeling agitated (reaction) |

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | `mmol/L` |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | `mg/dL` |
| 98979-8 | eGFR | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | `mL/min/{1.73_m2}` |
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | `g/dL` |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | `10*3/uL` |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | `mg/dL` |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | `%` |
| 9318-7 | Urine albumin-to-creatinine ratio | Albumin/Creatinine [Mass Ratio] in Urine | `mg/g` |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | `{score}` |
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
| 281038008 | Geriatric annual health check |
