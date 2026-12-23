# Terminology — Clara Schumann

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. Those marked * were looked up for this record on December 22, 2026 (tx.fhir.org or RxNav); the others were carried over with their displays from earlier validated records in this dataset.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| M25.531* | Pain in right wrist | Presenting problem; resolved at two weeks when the diagnosis was made |
| M75.41* | Impingement syndrome of right shoulder | Rotator cuff tendinopathy; active reason for the referral |
| H91.93* | Unspecified hearing loss, bilateral | Presenting problem; resolved at eight weeks |
| M65.4* | Radial styloid tenosynovitis [de Quervain] | From the consultation |
| R03.0* | Elevated blood-pressure reading, without diagnosis of hypertension | Two to eight weeks |
| H90.3* | Sensorineural hearing loss, bilateral | From the hearing test |
| N30.00* | Acute cystitis without hematuria | Sick visit |

## Medications (RxNorm)

| Code | Display |
|---|---|
| 198014* | naproxen 500 MG Oral Tablet |
| 198440* | acetaminophen 500 MG Oral Tablet |
| 1648755* | nitrofurantoin, macrocrystals 25 MG / nitrofurantoin, monohydrate 75 MG Oral Capsule |
| 855633* | diclofenac sodium 0.01 MG/MG Topical Gel |

## Immunizations (CVX)

187* zoster recombinant; 327* Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF; 189* HepB-CpG; 115* Tdap; 140* Influenza, split virus, trivalent, PF.

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 408870003* | Musculoskeletal care assessment | Intake examination at the keyboard |
| 4041000087108* | Plain X-ray of bilateral hands | Intake |
| 1311000087107* | Ultrasonography of right wrist | Consultation |
| 431344001* | Injection of tendon sheath using ultrasound guidance | Consultation |
| 228540009* | Hand therapy | Eight weeks |
| 20521004*, 252592009* | Basic pure tone audiometry, air and bone; Speech audiometry | Eight weeks |
| 27171005* | Urinalysis | Sick visit dipstick |
| 43362002* | Fitting of hearing aid | Five months |
| 171122006, 413107006, 171121004 | Hepatitis B screening; Hepatitis C screening; HIV screening | Five months |
| 713603004* | Advance care planning | Preventive visit |
| 24623002*, 104435004* | Screening mammography; Screening for occult blood in feces | Nine months |

## Encounters (SNOMED CT)

390906007 follow-up encounter; 185345009* Encounter for symptom (sick visit); 86013001* Periodic reevaluation and management of healthy individual (preventive visit).

## Results (LOINC)

| Code | Measure | Unit |
|---|---|---|
| 72514-3*, 83174-3*, 83173-5* | Pain score; grip strength, right and left | {score}, kg |
| 89025-1*, 89017-8*, 89019-4*, 89023-6* | Right ear thresholds at 500, 1000, 2000 and 4000 Hz | dB |
| 89024-4*, 89016-0*, 89018-6*, 89022-8* | Left ear thresholds at 500, 1000, 2000 and 4000 Hz | dB |
| 4537-7*, 1988-5, 33935-8* | Sedimentation rate, C-reactive protein, anti-CCP | mm/h, mg/L, U/mL |
| 89015-2* | Pure tone audiometry panel (category of the thresholds) | |
| 6690-2, 718-7, 777-3 | White cells, hemoglobin, platelets | 10*3/uL, g/dL |
| 2951-2, 2823-3, 2160-0, 98979-8, 2345-7 | Sodium, potassium, creatinine, eGFR, glucose | mmol/L, mg/dL, mL/min/{1.73_m2} |
| 4548-4, 3016-3 | Hemoglobin A1c, TSH | %, m[IU]/L |
| 2093-3, 2085-9, 13457-7, 2571-8 | Lipids | mg/dL |
| 44261-6, 55758-7, 70274-6, 75626-2 | PHQ-9, PHQ-2, GAD-7, AUDIT-C | {score} |
