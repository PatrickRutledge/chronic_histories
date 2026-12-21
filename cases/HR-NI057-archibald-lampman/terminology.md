# Terminology — Archibald Lampman

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 20 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting symptom at intake; resolved at the consultation visit | ICD-10-CM FY2026 | R07.89 | Other chest pain | S; echoes the documented chest pain after his canoe trip in 1896 |
| Presenting finding at intake; resolved at the consultation visit | ICD-10-CM FY2026 | R01.1 | Cardiac murmur, unspecified | S |
| Active from intake; the active reason for the referral (rule 41) and the indication for penicillin prophylaxis | ICD-10-CM FY2026 | Z86.79 | Personal history of other diseases of the circulatory system | S coding of his documented rheumatic fever (D); acute rheumatic fever (I00) sits in the circulatory chapter, so its history codes to Z86.79 |
| Recorded at the consultation visit (both_with_link) | ICD-10-CM FY2026 | I08.0 | Rheumatic disorders of both mitral and aortic valves | S; linked to his documented rheumatic fever and his physicians' "valvular incompetence" (D) and the retrospective reading (R). Combined code because both valves are involved, rather than I06.1 with I05.1 |
| Recorded at the consultation visit; resolved six weeks after surgery (both_with_link) | ICD-10-CM FY2026 | I71.21 | Aneurysm of the ascending aorta, without rupture | S; linked to the documented "aneurism of the artery at the base". The root is the first part of the ascending aorta; ICD-10-CM has no separate root code |
| Recorded six weeks after surgery | ICD-10-CM FY2026 | Z95.2 | Presence of prosthetic heart valve | S |
| Recorded six weeks after surgery | ICD-10-CM FY2026 | Z79.01 | Long term (current) use of anticoagulants | S |
| Recorded at the sick visit; resolved at the care-plan review | ICD-10-CM FY2026 | J06.9 | Acute upper respiratory infection, unspecified | S |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 731567 | 2 ML penicillin G benzathine 600000 UNT/ML Prefilled Syringe (1.2 million units, written as 2 mL; rule 52) |
| 855332 | warfarin sodium 5 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 308191 | amoxicillin 500 MG Oral Capsule (2 g, four capsules, before dental procedures) |

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 718-7 | Hemoglobin [Mass/volume] in Blood | g/dL | laboratory |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 777-3 | Platelets [#/volume] in Blood by Automated count | 10*3/uL | laboratory |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | mmol/L | laboratory |
| 2345-7 | Glucose [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} | laboratory |
| 1742-6 | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L | laboratory |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | mm/h | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | {INR} | laboratory (range 0.8 to 1.2 before warfarin; 2.0 to 3.0 on warfarin, stated as the target range) |
| 10230-1 | Left ventricular Ejection fraction | % | imaging |
| 29436-3 | Left ventricular Internal diameter minor axis diastole by US | mm | imaging |
| 29438-9 | Left ventricular Internal diameter minor axis systole by US | mm | imaging |
| 78176-5 | Aorta root Diameter by US 2D | mm | imaging |
| 18012-5 | Ascending thoracic aorta Diameter by US | mm | imaging |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panels: 58410-2 CBC panel - Blood by Automated count; 24323-8 Comprehensive metabolic 2000 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma. Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 433236007 | Transthoracic echocardiography |
| 419545005 | CT angiography of coronary artery with contrast |
| 34043003 | Dental consultation and report |
| 427731007 | Replacement of aortic root using mechanical prosthesis |
| 313395003 | Cardiac rehabilitation |
| 30088009 | Blood culture |
| 117015009 | Throat culture |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |
| 189 | HepB-CpG |

## Encounter types (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 390906007 | Follow-up encounter | Focused chronic-care visits |
| 185345009 | Encounter for symptom | Sick visit |
| 86013001 | Periodic reevaluation and management of healthy individual | Preventive visit (preventive_adult) |

## Other

| System | Code | Display |
|---|---|---|
| SNOMED CT | 716186003 | No known allergy |
| HL7 v3 RoleCode | FTH, MTH, SON, DAU | father, mother, natural son, natural daughter |
