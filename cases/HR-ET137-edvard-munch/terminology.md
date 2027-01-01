# Terminology — Edvard Munch

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM, LOINC, SNOMED CT, CVX and RxNorm. All of them, vital-sign codes included, were looked up for this record on January 1, 2027 (tx.fhir.org or RxNav).

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| H53.131 | Sudden visual loss, right eye | Sudden painless loss of sight in the right eye |
| H53.002 | Unspecified amblyopia, left eye | Left eye weaker since childhood |
| R03.0 | Elevated blood-pressure reading, without diagnosis of hypertension | Raised blood pressure |
| H43.11 | Vitreous hemorrhage, right eye | Bleeding into the vitreous of the right eye |
| H43.811 | Vitreous degeneration, right eye | Detachment of the vitreous of the right eye |
| I10 | Essential (primary) hypertension | High blood pressure |
| H10.212 | Acute toxic conjunctivitis, left eye | Paint thinner splashed into the left eye |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 730869 | amlodipine 5 MG / olmesartan medoxomil 20 MG Oral Tablet | Amlodipine 5 mg with olmesartan 20 mg |
| 310149 | erythromycin 0.005 MG/MG Ophthalmic Ointment | Erythromycin 0.5% eye ointment |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal conjugate vaccine |
| 187 | zoster recombinant | Shingles vaccine |
| 135 | Influenza, high-dose, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 55468007 | Ocular slit lamp examination | Slit-lamp examination |
| 866200001 | Ultrasonography of bilateral eyes | Ultrasound of both eyes |
| 410451008 | Indirect ophthalmoscopy | Examination of the right retina with a wide pupil; Examination of the whole right retina with a wide pupil and gentle pressure on the lid; Examination of the whole right retina with a wide pupil |
| 700070005 | Optical coherence tomography of retina | Scan of the macula of both eyes (optical coherence tomography) |
| 29303009 | Electrocardiographic procedure | Electrocardiogram |
| 49999004 | Irrigation of eye | Left eye rinsed with 2 liters of saline over 30 minutes |
| 392612009 | Fluorescein staining of cornea | Fluorescein dye |
| 40701008 | Echocardiography | Ultrasound of the heart |
| 713603004 | Advance care planning | Advance care planning conversation |
| 241462009 | US scan of abdominal aorta | Ultrasound of the abdominal aorta |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 281038008 Geriatric annual health check; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 75626-2 | Total score [AUDIT-C] | AUDIT-C, {score} |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 777-3 | Platelets [#/volume] in Blood by Automated count | Platelets, 10*3/uL |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR, mL/min/{1.73_m2} |
| 4548-4 | Hemoglobin A1c/Hemoglobin.total in Blood | Hemoglobin A1c, % |
| 79876-9 | Visual acuity best corrected Right eye by ETDRS eye chart | Best-corrected sight, right eye (ETDRS letters), {letters} |
| 79877-7 | Visual acuity best corrected Left eye by ETDRS eye chart | Best-corrected sight, left eye (ETDRS letters), {letters} |
| 79892-6 | Right eye Intraocular pressure | Eye pressure, right eye, mm[Hg] |
| 79893-4 | Left eye Intraocular pressure | Eye pressure, left eye, mm[Hg] |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 3016-3 | Thyrotropin [Units/volume] in Serum or Plasma | TSH, m[IU]/L |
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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24320-4 Basic metabolic 1998 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

H43.811 (vitreous degeneration, right eye) is the ICD-10-CM code used for a vitreous detachment. H10.212 covers the surface irritation after the splash; the small scrape is given in words, and a claim would also carry a code for the solvent (T52.8X1A). Coding is illustrative and does not replace the coding guidelines.
