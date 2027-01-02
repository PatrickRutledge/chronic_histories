# Terminology — Bedřich Smetana

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| H90.3 | Sensorineural hearing loss, bilateral | Hearing loss of the inner ear or hearing nerve |
| H93.13 | Tinnitus, bilateral | Ringing and roaring in both ears |
| R26.81 | Unsteadiness on feet | Unsteady walking |
| R51.9 | Headache, unspecified | Daily dull headache for two months before the first visit |
| A53.9 | Syphilis, unspecified | Reactive syphilis blood tests (RPR 1:64) |
| F43.21 | Adjustment disorder with depressed mood | Low mood after the loss of hearing and of his work (PHQ-9 score 14 at the first visit) |
| A52.15 | Late syphilitic neuropathy | Syphilis of the inner ears and hearing nerves with inflammation of the spinal fluid |
| H83.2X3 | Labyrinthine dysfunction, bilateral | Loss of balance function in both inner ears |
| K04.7 | Periapical abscess without sinus | Abscess at the root of a lower left molar |
| Z96.21 | Cochlear implant status | Cochlear implant in the right ear |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 863538 | penicillin G potassium 1000000 UNT/ML Injectable Solution | Penicillin G potassium 4 million units into a vein every 4 hours |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablets |
| 731570 | 4 ML penicillin G benzathine 600000 UNT/ML Prefilled Syringe | Penicillin G benzathine 2.4 million units into the muscle |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 327 | Pneumococcal conjugate PCV21, polysaccharide CRM197 conjugate, PF | Pneumococcal conjugate vaccine (PCV21) |
| 187 | zoster recombinant | Shingles vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 20521004 | Basic pure tone audiometry, air and bone | Hearing test |
| 91573000 | Tympanometry testing | Middle ear test (tympanometry): both eardrums move normally |
| 104334001 | Treponema pallidum antibody confirmatory test | Treponemal antibody test: reactive |
| 171121004 | HIV screening | HIV antigen and antibody test: negative; Second HIV test |
| 171122006 | Hepatitis B screening | Hepatitis B triple panel: immune from vaccination |
| 413107006 | Hepatitis C screening | Hepatitis C antibody: negative |
| 225337009 | Suicide risk assessment | Structured questions for suicide risk (C-SSRS screener) |
| 431625000 | MRI of internal auditory meatus with contrast | MRI of the hearing nerves and brain with contrast: both hearing nerves and a thin line of the membranes beside them take up contrast |
| 721101008 | Head impulse test | Head impulse test with a camera: response 0.31 on the right and 0.38 on the left |
| 277762005 | Lumbar puncture | Lumbar puncture: pressure 16 cm of water |
| 32485007 | Hospital admission | Hospital stay of 14 days for penicillin into a vein |
| 425196008 | Insertion of peripherally inserted central catheter | PICC line placed in the left arm on the second day |
| 36228007 | Ophthalmic examination and evaluation | Eye examination with wide pupils in hospital: no inflammation |
| 43362002 | Fitting of hearing aid | Two strong hearing aids fitted and measured in the ear |
| 23399008 | Vestibular rehabilitation | Balance training |
| 228557008 | Cognitive and behavioral therapy | Cognitive behavioral therapy |
| 252592009 | Speech audiometry | Speech test with both hearing aids after eight weeks of use: sentences in quiet; Speech test eight weeks after the implant was switched on |
| 429869002 | CT of temporal bone | CT of both temporal bones: inner ears open |
| 173291009 | Simple extraction of tooth | Lower left molar removed and the abscess drained by the dental surgeon |
| 50676004 | Implantation of cochlear prosthetic device, multiple channels | Cochlear implant placed in the right ear under general anesthesia |
| 713603004 | Advance care planning | Advance care planning conversation |
| 439307003 | Diagnostic analysis of cochlear implant with programming | Implant switched on and its first program set |
| 104435004 | Screening for occult blood in feces | Stool test for hidden blood (FIT): negative |
| 67533008 | Auditory rehabilitation | Listening training with a speech therapist |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 31147-2 | Reagin Ab [Titer] in Serum by RPR | RPR titer, {titer} |
| 91374-9 | Hearing threshold Ear - right --250 Hz | Right ear, 250 Hz, dB |
| 89025-1 | Hearing threshold Ear - right --500 Hz | Right ear, 500 Hz, dB |
| 89017-8 | Hearing threshold Ear - right --1000 Hz | Right ear, 1000 Hz, dB |
| 89019-4 | Hearing threshold Ear - right --2000 Hz | Right ear, 2000 Hz, dB |
| 89023-6 | Hearing threshold Ear - right --4000 Hz | Right ear, 4000 Hz, dB |
| 91375-6 | Hearing threshold Ear - left --250 Hz | Left ear, 250 Hz, dB |
| 89024-4 | Hearing threshold Ear - left --500 Hz | Left ear, 500 Hz, dB |
| 89016-0 | Hearing threshold Ear - left --1000 Hz | Left ear, 1000 Hz, dB |
| 89018-6 | Hearing threshold Ear - left --2000 Hz | Left ear, 2000 Hz, dB |
| 89022-8 | Hearing threshold Ear - left --4000 Hz | Left ear, 4000 Hz, dB |
| 806-0 | Leukocytes [#/volume] in Cerebrospinal Fluid by Manual count | Spinal fluid white cells, /uL |
| 2880-3 | Protein [Mass/volume] in Cerebrospinal Fluid | Spinal fluid protein, mg/dL |
| 2342-4 | Glucose [Mass/volume] in Cerebrospinal Fluid | Spinal fluid glucose, mg/dL |
| 31146-4 | Reagin Ab [Titer] in Cerebrospinal Fluid by VDRL | Spinal fluid VDRL titer, {titer} |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |

## Vital signs (LOINC)

| Code | Display | Use |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma; 89015-2 Pure tone air conduction threshold audiometry panel.

TSH is given in m[IU]/L, as in the other records. Titers use the unit {titer}. Penicillin doses are given in mL, because UCUM has no plain unit for penicillin units; the units stand in the text. Family relationships use HL7 v3 RoleCode DAU.
