# Terminology — Fanny Crosby

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm, checked on January 1 and 2, 2027 (tx.fhir.org or RxNav, or the dataset's own copy of earlier checks for the common laboratory and vital-sign codes).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| H54.0X55 | Blindness right eye category 5, blindness left eye category 5 | Blind in both eyes since infancy |
| H17.13 | Central corneal opacity, bilateral | Scarred corneas in both eyes since infancy |
| H57.12 | Ocular pain, left eye | Painful |
| I10 | Essential (primary) hypertension | High blood pressure |
| Z91.81 | History of falling | A fall in the year before the first visit |
| H18.422 | Band keratopathy, left eye | Calcium layer on the scarred left cornea (band keratopathy) |
| H40.52X0 | Glaucoma secondary to other eye disorders, left eye, stage unspecified | Raised pressure in the blind left eye |
| R00.1 | Bradycardia, unspecified | Very slow heartbeat with near-fainting |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 866436 | 24 HR metoprolol succinate 50 MG Extended Release Oral Tablet | Metoprolol succinate 50 mg long-acting tablet |
| 1188426 | carboxymethylcellulose sodium 5 MG/ML Ophthalmic Solution | Carboxymethylcellulose 0.5 percent eye drops |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg tablets |
| 314072 | latanoprost 0.05 MG/ML Ophthalmic Solution | Latanoprost 0.005 percent eye drops |
| 1923428 | timolol 2.5 MG/ML Ophthalmic Solution | Timolol 0.25 percent eye drops |
| 310015 | dorzolamide 20 MG/ML Ophthalmic Solution | Dorzolamide 2 percent eye drops |
| 312075 | ofloxacin 3 MG/ML Ophthalmic Solution | Ofloxacin 0.3 percent eye drops |
| 308136 | amlodipine 2.5 MG Oral Tablet | Amlodipine 2.5 mg tablet |
| 197361 | amlodipine 5 MG Oral Tablet | Amlodipine 5 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 187 | zoster recombinant | Shingles vaccine |
| 115 | Tdap | Tdap vaccine |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal vaccine (PCV20) |
| 303 | RSV, recombinant, protein subunit RSVpreF, adjuvant reconstituted, 0.5 mL, PF | RSV vaccine |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 55468007 | Ocular slit lamp examination | Slit lamp examination of both eyes |
| 19731001 | Ultrasound study of eye | Ultrasound of both eyes |
| 32485007 | Hospital admission | Admission to the hospital by ambulance for a very slow heartbeat |
| 23852006 | Cardiac monitoring | Heart monitoring in the hospital for two days |
| 172436006 | Chelation of cornea | Loose surface removed and calcium dissolved from the left cornea with EDTA drops |
| 428497007 | Insertion of therapeutic contact lens into cornea | Soft lens placed on the left eye as a dressing |
| 228653003 | Occupational therapy home visit | Home visit by the occupational therapist |
| 713603004 | Advance care planning | Advance care planning conversation |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 17861-6 | Calcium [Mass/volume] in Serum or Plasma | Calcium, mg/dL |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-creatinine ratio, mg/g |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Eye pain, 0 to 10, {score} |
| 79893-4 | Left eye Intraocular pressure | Pressure in the left eye, mm[Hg] |
| 79892-6 | Right eye Intraocular pressure | Pressure in the right eye, mm[Hg] |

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

Home blood pressure, standing blood pressure, the electrocardiogram intervals, the finger-stick glucose and the hospital's results are given in text. Eye drops are dosed in drops.
