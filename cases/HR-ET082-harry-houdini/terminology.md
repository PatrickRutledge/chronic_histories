# Terminology — Harry Houdini

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Every code below, vital signs and questionnaires included, was looked up with its display on December 29, 2026 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| K35.80 | Unspecified acute appendicitis |
| A08.4 | Viral intestinal infection, unspecified |

K35.80 covers appendicitis without a burst appendix, abscess or peritonitis; the scan showed none. It is also right for the clinical diagnosis at intake. A08.4 is used because no virus was tested for. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 1665046 | ceftriaxone 2000 MG Injection |
| 311683 | 100 ML metronidazole 5 MG/ML Injection |
| 200346 | cefdinir 300 MG Oral Capsule |
| 311681 | metronidazole 500 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 1148701004 | Computed tomography of abdomen and pelvis with intravenous contrast |
| 73761001 | Colonoscopy |
| 710197007 | Ultrasonography of appendix |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 86013001 | Periodic reevaluation and management of healthy individual |
| 716186003 | No known allergy |

CPT 99396, 90471 and 90472 appear only as plain text. The family relationships use HL7 v3 RoleCode MTH and FTH.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 770-8 | Neutrophils | Neutrophils/Leukocytes in Blood by Automated count | % |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 1988-5 | C-reactive protein | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 72514-3 | Abdominal pain (0 to 10) | Pain severity - 0-10 verbal numeric rating [Score] - Reported | {score} |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |

Panels: 58410-2 (blood count), 51990-0 (basic metabolic panel) and 24331-1 (lipids).

## Vital signs (LOINC)

| Code | Display | Unit |
|---|---|---|
| 8302-2 | Body height | cm |
| 29463-7 | Body weight | kg |
| 39156-5 | Body mass index (BMI) [Ratio] | kg/m2 |
| 8480-6 | Systolic blood pressure | mm[Hg] |
| 8462-4 | Diastolic blood pressure | mm[Hg] |
| 8867-4 | Heart rate | /min |
| 9279-1 | Respiratory rate | /min |
| 8310-5 | Body temperature | Cel |
| 59408-5 | Oxygen saturation in Arterial blood by Pulse oximetry | % |

Reference ranges are those of the ABIM Laboratory Test Reference Ranges (January 2026), opened for this record: adult male where the table gives one, C-reactive protein 0.8 mg/dL written as 8.0 mg/L, total cholesterol and triglycerides at the "desirable" and "normal" limits, and LDL cholesterol flagged from 130 mg/dL, where "borderline-high" begins. The AIR score, urine strip and the size of the appendix are given in text only. Scores use the unit {score}, which has no plain display.
