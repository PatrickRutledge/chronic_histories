# Terminology — Rosalba Carriera

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| H25.11 | Age-related nuclear cataract, right eye | Right eye: cataract of many years' standing |
| H25.12 | Age-related nuclear cataract, left eye | Left eye: dense cataract |
| H54.2X21 | Low vision right eye category 2, low vision left eye category 1 | Low vision in both eyes with the best glasses: right 20/400 |
| F32.1 | Major depressive disorder, single episode, moderate | Depression |
| H59.021 | Cataract (lens) fragments in eye following cataract surgery, right eye | Right eye: piece of the lens left behind after cataract surgery |
| H59.031 | Cystoid macular edema following cataract surgery, right eye | Right eye: swelling of the center of the retina after cataract surgery |
| H54.2X11 | Low vision right eye category 1, low vision left eye category 1 | Low vision in both eyes with the best glasses: right 20/80 |
| H90.3 | Sensorineural hearing loss, bilateral | Mild hearing loss in both ears |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 1376336 | prednisolone acetate 10 MG/ML Ophthalmic Suspension | Prednisolone acetate 1 percent eye drops |
| 860107 | ketorolac tromethamine 5 MG/ML Ophthalmic Solution | Ketorolac 0.5 percent eye drops |
| 1923432 | dorzolamide 20 MG/ML / timolol 5 MG/ML Ophthalmic Solution | Dorzolamide 2 percent with timolol 0.5 percent eye drops |
| 312941 | sertraline 50 MG Oral Tablet | Sertraline 50 mg tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 135 | Influenza, high-dose, trivalent, PF | High-dose influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 225337009 | Suicide risk assessment | Structured question for suicide risk (C-SSRS screener) |
| 55468007 | Ocular slit lamp examination | Slit-lamp examination with the best glasses in place |
| 76949005 | Gonioscopy | Gonioscopy: drainage angles wide open in both eyes |
| 866200001 | Ultrasonography of bilateral eyes | Ultrasound of both eyes: retinas attached |
| 243710004 | Provision of low vision aid | First vision aids fitted at home and practiced: lamps |
| 228557008 | Cognitive and behavioral therapy | Cognitive behavioral therapy with planned activities |
| 1345052008 | Phacoemulsification of cataract with intraocular lens implantation into right eye | Right cataract removed under local anesthesia by an experienced surgeon |
| 183452005 | Emergency hospital admission | Emergency admission to the eye hospital for high pressure in the right eye |
| 71381000146107 | Pars plana vitrectomy with removal of dropped nucleus | Vitrectomy on the right eye with removal of the sunken piece of lens |
| 700070005 | Optical coherence tomography of retina | Scan of both maculas; Scan of the right macula: central thickness 410 micrometers; Scan of the right macula after three months of drops: central thickness 368 micrometers |
| 713603004 | Advance care planning | Advance care planning conversation |
| 384151000119104 | Screening mammography of bilateral breasts | Screening mammogram: no sign of cancer |
| 312681000 | Bone density scan | Bone density scan: T-score -1.3 at the spine and -1.6 at the hip |
| 20521004 | Basic pure tone audiometry, air and bone | Hearing test: mild loss in both ears |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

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
| 2132-9 | Cobalamin (Vitamin B12) [Mass/volume] in Serum or Plasma | Vitamin B12, pg/mL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |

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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma.

TSH is given in m[IU]/L, as in the other records. Eye drops use the unit {drop}. Family relationships use HL7 v3 RoleCode MTH and SIS.
