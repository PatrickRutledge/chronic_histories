# Terminology — Pixinguinha

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the ejection fraction, lipoprotein(a), NT-proBNP, PEth and questionnaire codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R07.89 | Other chest pain |
| I25.2 | Old myocardial infarction |
| I10 | Essential (primary) hypertension |
| E78.00 | Pure hypercholesterolemia, unspecified |
| F10.10 | Alcohol abuse, uncomplicated |
| I25.118 | Atherosclerotic heart disease of native coronary artery with other forms of angina pectoris |
| I71.43 | Infrarenal abdominal aortic aneurysm, without rupture |
| J20.9 | Acute bronchitis, unspecified |

R07.89 stands for the chest pressure at intake, before cardiology confirmed angina; I25.118 replaces it at the second visit. I25.2 records the heart attack of nine months before intake, which is past the four weeks of an acute code. F10.10 is the ICD-10-CM code for mild alcohol use disorder; its display uses an older term. Coding is illustrative and does not replace the coding guidelines.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 308416 | aspirin 81 MG Delayed Release Oral Tablet |
| 309362 | clopidogrel 75 MG Oral Tablet |
| 617311 | atorvastatin 40 MG Oral Tablet |
| 979492 | losartan potassium 50 MG Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet |
| 314200 | pantoprazole 40 MG Delayed Release Oral Tablet |
| 259255 | atorvastatin 80 MG Oral Tablet |
| 197361 | amlodipine 5 MG Oral Tablet |
| 308135 | amlodipine 10 MG Oral Tablet |
| 349556 | ezetimibe 10 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |

Atorvastatin and amlodipine each appear twice, once for each strength.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 187 | zoster recombinant |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF |
| 305 | RSV, bivalent, protein subunit RSVpreF, diluent reconstituted, 0.5 mL, PF |
| 135 | Influenza, high-dose, trivalent, PF |

## Procedures and encounter types (SNOMED CT)

| Code | Display |
|---|---|
| 33367005 | Angiography of coronary artery |
| 29303009 | Electrocardiographic procedure |
| 40701008 | Echocardiography |
| 447526004 | Radionuclide myocardial perfusion stress study using technetium (99m-Tc) tetrofosmin |
| 698356002 | Abdominal aortic aneurysm screening |
| 395697009 | Cardiac rehabilitation - phase 2 |
| 399208008 | Plain X-ray of chest |
| 713603004 | Advance care planning |
| 390906007 | Follow-up encounter |
| 185345009 | Encounter for symptom |
| 281038008 | Geriatric annual health check |

HCPCS G0439 and G0008 and CPT 99497 appear only as plain text in the wellness visit. The family relationship uses HL7 v3 RoleCode BRO (brother). Playing an instrument during monitoring is not coded; it is described in the rehabilitation entry. 395697009 is used for the outpatient program.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2324-2 | GGT | Gamma glutamyl transferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | HbA1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 43583-4 | Lipoprotein(a) | Lipoprotein a [Moles/volume] in Serum or Plasma | nmol/L |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 74661-0 | PEth | Phosphatidylethanol [Mass/volume] in Blood | ng/mL |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 44261-6 | PHQ-9 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | {score} |
| 10230-1 | Ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |

Reference ranges are typical adult male ranges chosen for the teaching record. The LDL range (up to 99 mg/dL) is a general laboratory range; his treatment goal is lower. eGFR (CKD-EPI 2021, without a race term) is calculated from the record's own creatinine and age. The aneurysm width, the six-minute walk, METs, Timed Up and Go and Mini-Cog are given in text only. Units without a plain UCUM display follow the earlier records: eGFR in mL/min/{1.73_m2}, survey scores in {score}, and TSH in m[IU]/L.
