# Terminology — Hector de Saint-Denys Garneau

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes were checked on 20 December 2026 against tx.fhir.org (ICD-10-CM, LOINC, SNOMED CT, CVX) and RxNav (RxNorm); displays are the exact server displays.

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting symptom at intake; resolved at the consultation visit | ICD-10-CM FY2026 | R06.09 | Other forms of dyspnea | S |
| Presenting symptom at intake; resolved at the consultation visit | ICD-10-CM FY2026 | R00.2 | Palpitations | S |
| Active from intake; the active reason for the referral (rule 41) and the indication for penicillin prophylaxis | ICD-10-CM FY2026 | Z86.79 | Personal history of other diseases of the circulatory system | S coding of his documented rheumatism and heart lesion (D); acute rheumatic fever (I00) sits in the circulatory chapter, so its history codes to Z86.79 |
| Recorded at the consultation visit (both_with_link) | ICD-10-CM FY2026 | I05.2 | Rheumatic mitral stenosis with insufficiency | S; linked to his documented heart lesion after rheumatism (D) and the retrospective reading (R). Combined code because the stenosis has mild regurgitation |
| Recorded at the consultation visit | ICD-10-CM FY2026 | I48.0 | Paroxysmal atrial fibrillation | S |
| Recorded at the consultation visit | ICD-10-CM FY2026 | Z79.01 | Long term (current) use of anticoagulants | S |
| Recorded at the sick visit; resolved at the care-plan review | ICD-10-CM FY2026 | S61.412A | Laceration without foreign body of left hand, initial encounter | S |

No ICD-10-CM code in F10 to F99 is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 731567 | 2 ML penicillin G benzathine 600000 UNT/ML Prefilled Syringe (1.2 million units, written as 2 mL; rule 52) |
| 855332 | warfarin sodium 5 MG Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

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
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L | laboratory (unit printed as written; rule 52) |
| 6301-6 | INR in Platelet poor plasma by Coagulation assay | {INR} | laboratory (range 0.8 to 1.2 before warfarin; 2.0 to 3.0 on warfarin, stated as the target range) |
| 33762-6 | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL | laboratory |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | mg/L | laboratory |
| 30341-2 | Erythrocyte [Sedimentation Rate] in Blood | mm/h | laboratory |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | % | laboratory |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL | laboratory |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL | laboratory |
| 78179-9 | Mitral valve Orifice area by US.2D+Measured by planimetry | cm2 | imaging |
| 18059-6 | Mitral valve Mean pressure gradient by US.doppler | mm[Hg] | imaging |
| 29469-4 | Left atrial Major axis diameter anterior-posterior systole by US 2D | mm | imaging |
| 82341-9 | Right ventricular Intrachamber systolic pressure estimated by US | mm[Hg] | imaging (used for the estimated pulmonary systolic pressure) |
| 10230-1 | Left ventricular Ejection fraction | % | imaging |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} | survey |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} | survey |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | {score} | survey |
| 75626-2 | Total score [AUDIT-C] | {score} | survey |

Panels: 58410-2 CBC panel - Blood by Automated count; 24323-8 Comprehensive metabolic 2000 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma. Vital signs use the nine LOINC codes of the model records (8302-2, 29463-7, 39156-5, 8480-6, 8462-4, 8867-4, 9279-1, 8310-5, 59408-5).

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 29303009 | Electrocardiographic procedure |
| 427047002 | Holter extended electrocardiographic recording |
| 433236007 | Transthoracic echocardiography |
| 105376000 | Transesophageal echocardiography |
| 174987003 | Percutaneous transluminal mitral valvotomy (used for percutaneous mitral balloon commissurotomy) |
| 28961007 | Suture of skin wound of limb |
| 713603004 | Advance care planning |

## Immunizations (CVX)

| Code | Display |
|---|---|
| 140 | Influenza, split virus, trivalent, PF |
| 115 | Tdap |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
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
| HL7 v3 RoleCode | FTH, MTH, BRO, SIS | father, mother, brother, sister |
