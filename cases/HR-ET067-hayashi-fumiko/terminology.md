# Terminology — Hayashi Fumiko

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medicine, vaccine and procedure codes and the heart ultrasound, troponin, lipoprotein(a), carbon monoxide and questionnaire codes were looked up on December 27, 2026 (tx.fhir.org or RxNav). The other codes were carried over with their displays from earlier validated records.

## Diagnoses (ICD-10-CM)

| Code | Display |
|---|---|
| R07.89 | Other chest pain |
| I34.1 | Nonrheumatic mitral (valve) prolapse |
| F17.210 | Nicotine dependence, cigarettes, uncomplicated |
| E78.00 | Pure hypercholesterolemia, unspecified |
| G47.00 | Insomnia, unspecified |
| Z56.6 | Other physical and mental strain related to work |
| I20.81 | Angina pectoris with coronary microvascular dysfunction |
| N30.00 | Acute cystitis without hematuria |

R07.89 stands for the chest tightness until its cause was found. I20.81 is the specific code for angina from coronary microvascular dysfunction. ICD-10-CM does not allow I20 together with a code for coronary atherosclerosis (I25.1-), so the small plaque is described in text and is not coded. I34.1 names the prolapse; the leak is described in the problem title and not coded separately.

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198039 | nitroglycerin 0.4 MG Sublingual Tablet |
| 636671 | varenicline 0.5 MG Oral Tablet |
| 636676 | varenicline 1 MG Oral Tablet |
| 854873 | zolpidem tartrate 10 MG Oral Tablet |
| 854876 | zolpidem tartrate 5 MG Oral Tablet |
| 617310 | atorvastatin 20 MG Oral Tablet |
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet |
| 866412 | 24 HR metoprolol succinate 100 MG Extended Release Oral Tablet |
| 1648755 | nitrofurantoin, macrocrystals 25 MG / nitrofurantoin, monohydrate 75 MG Oral Capsule |

MED-002 and MED-003 are the same varenicline tablet at two doses, and MED-006 and MED-010 the same zolpidem tablet. Nitrofurantoin 100 mg is the capsule of 25 mg macrocrystals and 75 mg monohydrate.

## Immunizations (CVX)

| Code | Display |
|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF |
| 115 | Tdap |
| 140 | Influenza, split virus, trivalent, PF |

## Procedures (SNOMED CT)

| Code | Display |
|---|---|
| 268400002 | 12 lead ECG |
| 167252002 | Urine pregnancy test |
| 427047002 | Holter extended electrocardiographic recording |
| 419545005 | CT angiography of coronary artery with contrast |
| 433236007 | Transthoracic echocardiography |
| 241439007 | PET heart study |
| 868185009 | Cognitive behavioral therapy for insomnia |
| 313395003 | Cardiac rehabilitation |
| 117010004 | Urine culture |
| 713603004 | Advance care planning |
| 700152009 | Human papilloma virus screening |
| 68793005 | Serologic test |
| 24623002 | Screening mammography |
| 71711000112103 | Occult blood detected in feces by immunoassay |

The calcium score and the PET flow reserve are given in text only, because the tests were not done on visit dates. No SNOMED term was found for a long-term patch recorder; the extended Holter term is used.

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
| 2093-3 | Total cholesterol | Cholesterol [Mass/volume] in Serum or Plasma | mg/dL |
| 2085-9 | HDL cholesterol | Cholesterol in HDL [Mass/volume] in Serum or Plasma | mg/dL |
| 13457-7 | LDL cholesterol (calculated) | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | mg/dL |
| 2571-8 | Triglycerides | Triglyceride [Mass/volume] in Serum or Plasma | mg/dL |
| 43583-4 | Lipoprotein(a) | Lipoprotein a [Moles/volume] in Serum or Plasma | nmol/L |
| 1742-6 | ALT | Alanine aminotransferase [Enzymatic activity/volume] in Serum or Plasma | U/L |
| 3016-3 | TSH | Thyrotropin [Units/volume] in Serum or Plasma | m[IU]/L |
| 2276-4 | Ferritin | Ferritin [Mass/volume] in Serum or Plasma | ng/mL |
| 89579-7 | High-sensitivity troponin I | Troponin I.cardiac [Mass/volume] in Serum or Plasma by High sensitivity method | ng/L |
| 33762-6 | NT-proBNP | Natriuretic peptide.B prohormone N-Terminal [Mass/volume] in Serum or Plasma | pg/mL |
| 96701-8 | Exhaled carbon monoxide | Carbon monoxide/Gas total corrected for ambient CO Exhaled gas --at end expiration | [ppm] |
| 88474-2 | Seattle Angina Questionnaire-7 summary (0 to 100, higher is better) | Overall summary score [SAQ] | {score} |
| 55758-7 | PHQ-2 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | {score} |
| 75626-2 | AUDIT-C | Total score [AUDIT-C] | {score} |
| 10230-1 | Left ventricular ejection fraction (echocardiogram) | Left ventricular Ejection fraction | % |
| 29438-9 | Left ventricular end-systolic diameter (echocardiogram) | Left ventricular Internal diameter minor axis systole by US | mm |
| 79984-1 | Left atrial volume index (echocardiogram) | Left atrial End-systolic volume (by US.2D+Calculated by biplane method of disks)/Body surface area | mL/m2 |
| 29448-8 | Mitral leak: effective opening, EROA (echocardiogram) | Mitral valve Effective regurgitant orifice area by US.doppler+Calculated by PISA method | cm2 |
| 29449-6 | Mitral leak: volume per beat (echocardiogram) | Mitral valve Regurgitant volume by US.doppler+Calculated by PISA method | mL |
