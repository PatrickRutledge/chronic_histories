# Terminology — Emily Carr

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Known at intake (both_with_link); carries the referral | ICD-10-CM FY2026 | I25.10 | Atherosclerotic heart disease of native coronary artery without angina pectoris | S; linked to her documented first heart attack (D) |
| Known at intake; resolved at the consultation, past the four-week acute period | ICD-10-CM FY2026 | I21.4 | Non-ST elevation (NSTEMI) myocardial infarction | S |
| Known at intake; resolved at the preventive examination | ICD-10-CM FY2026 | I25.5 | Ischemic cardiomyopathy | S |
| Known at intake | ICD-10-CM FY2026 | I10 | Essential (primary) hypertension | S |
| Known at intake | ICD-10-CM FY2026 | E78.5 | Hyperlipidemia, unspecified | S |
| Recorded at the sick visit; resolved at the preventive examination | ICD-10-CM FY2026 | A08.4 | Viral intestinal infection, unspecified | S |

ICD-10-CM has no code for a reduced ejection fraction without heart failure; I25.5 is used for the ischemic left ventricular dysfunction after the infarction. No behavioral-health code is used and every depression screen is below threshold, so no safety assessment is required. The historical diagnosis “hysteria” is not coded.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 1116635 | ticagrelor 90 MG Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 866427 | 24 HR metoprolol succinate 25 MG Extended Release Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 311354 | lisinopril 5 MG Oral Tablet |
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet (as needed) |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 104894 | ondansetron 4 MG Disintegrating Oral Tablet (as needed, three days) |

Checked with RxNav on 19 December 2026.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 51990-0 | Basic metabolic panel (organizer) | — | panel |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR (CKD-EPI 2021), glucose | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 3094-0, 2028-9 | Urea nitrogen, bicarbonate (sick visit) | mg/dL, mmol/L | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 777-3 | Hemoglobin, white cell count, platelets | g/dL, 10*3/uL | laboratory |
| 4548-4 | HbA1c | % | laboratory |
| 1742-6 | ALT | U/L | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 10835-7 | Lipoprotein(a) | mg/dL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 44261-6 | PHQ-9 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |
| 72233-0 | Mini-Cog total score | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. Lipid results are not grouped under the lipid panel organizer, whose LOINC name contains a year that the true-date step could shift. The ejection fractions, the angiogram, rehabilitation exercise capacity, bone density, visual acuity and the Timed Up and Go test are in procedures and note text.

## Procedures, immunizations, and encounter types

- Procedures (SNOMED CT): Placement of stent in coronary artery 36969009 (in hospital, before intake); Transthoracic echocardiography 433236007 (in hospital and after the four-month review); Electrocardiographic procedure 29303009; Cardiac rehabilitation - phase 2 395697009; Hepatitis C screening 413107006; Hepatitis B screening 171122006; Advance care planning 713603004; Screening mammography 24623002; Bone density scan 312681000.
- Immunizations (CVX): 135 Influenza, high-dose, trivalent, PF (last season and this season); 216 Pneumococcal conjugate PCV20; 303 RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF; 187 zoster recombinant (two doses); 115 Tdap.
- Allergy: No known allergy, SNOMED CT 716186003.
- Encounter types (SNOMED CT): Follow-up encounter 390906007 (chronic-care visits); Encounter for symptom 185345009 (sick visit); Periodic reevaluation and management of healthy individual 86013001 (initial preventive physical examination).
- Family history relationships (HL7 RoleCode): MTH mother, FTH father, BRO brother.

All codes were checked against tx.fhir.org (LOINC, SNOMED CT International Edition, ICD-10-CM, CVX) and RxNav on 19 December 2026.
