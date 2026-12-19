# Terminology — Christina Rossetti

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

## Diagnoses

| Use | System | Code | Display | Evidence |
|---|---|---|---|---|
| Presenting problem (both_with_link); resolved at the consultation | ICD-10-CM FY2026 | E05.90 | Thyrotoxicosis, unspecified without thyrotoxic crisis or storm | S; linked to the documented onset of her illness (D) |
| Known at intake | ICD-10-CM FY2026 | H05.243 | Constant exophthalmos, bilateral | S |
| Recorded at the consultation (both_with_link) | ICD-10-CM FY2026 | E05.00 | Thyrotoxicosis with diffuse goiter without thyrotoxic crisis or storm | S; linked to the Graves' disease her physicians diagnosed in 1871 (D) |
| Recorded at the sick visit; resolved at the preventive visit | ICD-10-CM FY2026 | J02.9 | Acute pharyngitis, unspecified | S |

ICD-10-CM has no specific code for thyroid eye disease; the exophthalmos code is used with the Graves' disease code. No behavioral-health code is used and every depression screen is below threshold, so no safety assessment is required.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 856457 | propranolol hydrochloride 20 MG Oral Tablet |
| 1188426 | carboxymethylcellulose sodium 5 MG/ML Ophthalmic Solution (as needed) |
| 197941 | methimazole 10 MG Oral Tablet (two tablets, then one) |
| 197942 | methimazole 5 MG Oral Tablet |
| 861068 | selenomethionine 0.2 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet (as needed) |

Checked with RxNav on 19 December 2026. RxNorm has no sodium selenite tablet; selenomethionine 200 micrograms gives the same daily selenium as the guideline's sodium selenite 100 micrograms twice daily.

## Results (LOINC 2.81)

| Code | Measure | Unit | Category |
|---|---|---|---|
| 3016-3 | TSH | m[IU]/L | laboratory |
| 3024-7 | Free T4 | ng/dL | laboratory |
| 3053-6 | Total T3 | ng/dL | laboratory |
| 5385-0 | TSH receptor antibodies | [IU]/L | laboratory |
| 58410-2 | CBC panel (organizer) | — | panel |
| 718-7, 6690-2, 751-8, 777-3 | Hemoglobin, white cell count, neutrophils, platelets | g/dL, 10*3/uL | laboratory |
| 2951-2, 2823-3, 2345-7, 17861-6, 2160-0, 98979-8 | Sodium, potassium, glucose, calcium, creatinine, eGFR (CKD-EPI 2021) | mmol/L, mg/dL, mL/min/{1.73_m2} | laboratory |
| 1742-6, 1920-8, 6768-6, 1975-2, 1751-7 | ALT, AST, alkaline phosphatase, total bilirubin, albumin | U/L, mg/dL, g/dL | laboratory |
| 2093-3, 2085-9, 13457-7, 2571-8 | Total, HDL and calculated LDL cholesterol, triglycerides | mg/dL | laboratory |
| 55758-7 | PHQ-2 total score | {score} | survey |
| 70274-6 | GAD-7 total score | {score} | survey |
| 75626-2 | AUDIT-C total score | {score} | survey |

Reference ranges are typical adult female ranges chosen for the teaching record. The clinical activity score, exophthalmometry, visual acuity, colour vision and the modified Centor score are recorded in note text and procedures. Chemistry results are not grouped under the metabolic or lipid panel organizers, whose LOINC names contain a year that the true-date step would shift.

## Procedures, immunizations, and encounter types

- Procedures (SNOMED CT): Electrocardiographic procedure 29303009; Urine pregnancy test 167252002; Ophthalmic examination and evaluation 36228007 (twice); HIV screening 171121004; Hepatitis C screening 413107006; Hepatitis B screening 171122006; Screening for malignant neoplasm of cervix 171149006; Advance care planning 713603004; Screening mammography 24623002.
- Immunizations (CVX): 140 Influenza, split virus, trivalent, PF (last season and this season); 115 Tdap; 189 HepB-CpG (two doses).
- Allergy: No known allergy, SNOMED CT 716186003.
- Encounter types (SNOMED CT): Follow-up encounter 390906007 (chronic-care visits); Encounter for symptom 185345009 (sick visit); Periodic reevaluation and management of healthy individual 86013001 (preventive visit).
- Family history: none recorded.

All codes were checked against tx.fhir.org (LOINC, SNOMED CT International Edition, ICD-10-CM, CVX) and RxNav on 19 December 2026.
