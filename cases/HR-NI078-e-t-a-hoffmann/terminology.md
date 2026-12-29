# Terminology — E. T. A. Hoffmann

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine and vaccine codes, the procedure codes and the nerve conduction, spinal fluid, grip strength, vital capacity, vitamin, urate and questionnaire codes were looked up on December 28, 2026 (tx.fhir.org or RxNav). The blood count, metabolic, lipid and liver codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R29.898 | Other symptoms and signs involving the musculoskeletal system |
| R26.89 | Other abnormalities of gait and mobility |
| Z72.89 | Other problems related to lifestyle |
| Z72.0 | Tobacco use |
| M10.9 | Gout, unspecified |
| G61.81 | Chronic inflammatory demyelinating polyneuritis |
| M10.072 | Idiopathic gout, left ankle and foot |

R29.898 stands for the weakness at intake, before its cause was known; G61.81 replaces it after the nerve tests. ICD-10-CM calls CIDP a polyneuritis. Z72.89 records drinking above the low-risk limit without an alcohol use disorder; no F code is used. The big toe is coded with the ankle and foot (M10.072).

## Medications (RxNorm)

| Code | Display |
|---|---|
| 313323 | thiamine 100 MG Oral Tablet |
| 198440 | acetaminophen 500 MG Oral Tablet |
| 310431 | gabapentin 300 MG Oral Capsule |
| 1809421 | 100 ML immunoglobulin G, human 100 MG/ML Injection |
| 198145 | prednisone 10 MG Oral Tablet |
| 310430 | gabapentin 100 MG Oral Capsule |

Immunoglobulin is coded by its generic clinical drug (100 mL of 100 mg/mL, that is 10 g); the doses of 27.5 g and 55 g combine several containers. MED-004 and MED-005 are the same product in two regimens.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 115 | Tdap |
| 189 | HepB-CpG |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 40675008 | Serologic test for syphilis |
| 171121004 | HIV screening |
| 171122006 | Hepatitis B screening |
| 413107006 | Hepatitis C screening |
| 391555000 | Serum immunofixation |
| 414191008 | Fall risk assessment |
| 431985004 | MRI of spine with contrast |
| 91251008 | Physical therapy procedure |
| 51110005 | Nerve conduction study |
| 42803009 | Electromyography |
| 277762005 | Lumbar puncture |
| 84478008 | Occupational therapy |
| 413579003 | Arthrocentesis of joint of toe |
| 312725000 | Duplex ultrasonography of veins of lower limb |
| 713603004 | Advance care planning |
| 104435004 | Screening for occult blood in feces |

The INCAT and I-RODS scores have no LOINC code and are given in text only, as are the immunofixation, syphilis, HIV and hepatitis results. Spirometry is recorded by its result (LOINC 19872-1). Ankle braces and dictation software are given in text.

## Results (LOINC)

| Code | Measure | Display | Unit |
|---|---|---|---|
| 718-7 | Hemoglobin | Hemoglobin [Mass/volume] in Blood | g/dL |
| 6690-2 | White cell count | Leukocytes [#/volume] in Blood by Automated count | 10*3/uL |
| 777-3 | Platelets | Platelets [#/volume] in Blood by Automated count | 10*3/uL |
| 2951-2 | Sodium | Sodium [Moles/volume] in Serum or Plasma | mmol/L |
| 2823-3 | Potassium | Potassium [Moles/volume] in Serum or Plasma | mmol/L |
| 2160-0 | Creatinine | Creatinine [Mass/volume] in Serum or Plasma | mg/dL |
| 98979-8 | eGFR (CKD-EPI 2021) | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | mL/min/{1.73_m2} |
| 2345-7 | Glucose | Glucose [Mass/volume] in Serum or Plasma | mg/dL |
| 4548-4 | Hemoglobin A1c | Hemoglobin A1c/Hemoglobin.total in Blood | % |
| 1920-8 | AST | Aspartate aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2132-9 | Vitamin B12 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | pg/mL |
| 2284-8 | Folate | Folate [Mass/volume] in Serum or Plasma | ng/mL |
| 74444-1 | Vitamin B1 (thiamine pyrophosphate, whole blood) | Thiamine pyrophosphate [Moles/volume] in Blood | nmol/L |
| 2157-6 | Creatine kinase | Creatine kinase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 1988-5 | CRP | C reactive protein [Mass/volume] in Serum or Plasma | mg/L |
| 2458-8 | Total IgA | IgA [Mass/volume] in Serum or Plasma | mg/dL |
| 3084-1 | Serum urate | Urate [Mass/volume] in Serum or Plasma | mg/dL |
| 19872-1 | Forced vital capacity, percent of predicted (seated) | FVC measured/predicted | % |
| 83174-3 | Grip strength, right (writing) hand | Grip strength Hand - right Dynamometer | kg |
| 83173-5 | Grip strength, left hand | Grip strength Hand - left Dynamometer | kg |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 75624-7 | AUDIT (full questionnaire) | Total score [AUDIT] | {score} |
| 98675-2 | Nerve conduction speed, right median nerve (forearm) | Motor nerve conduction velocity Right median nerve | m/s |
| 98683-6 | Nerve conduction speed, right ulnar nerve (forearm) | Motor nerve conduction velocity Right ulnar nerve | m/s |
| 98689-3 | Nerve conduction speed, right fibular nerve (leg) | Motor nerve conduction velocity Right fibular nerve | m/s |
| 2880-3 | Spinal fluid protein | Protein [Mass/volume] in Cerebrospinal Fluid | mg/dL |
| 806-0 | Spinal fluid white cells | Leukocytes [#/volume] in Cerebrospinal Fluid by Manual count | /uL |
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
