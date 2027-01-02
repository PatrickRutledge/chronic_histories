# Terminology — Florence Harding

> **SYNTHETIC RECORD, NOT A REAL MEDICAL RECORD**

Codes are ICD-10-CM FY2026, LOINC, SNOMED CT, CVX and RxNorm. The diagnosis, medication, procedure and vaccine codes and the scored instruments were looked up on January 1, 2027 (tx.fhir.org or RxNav); the other laboratory and vital-sign codes were checked the same day.

## Diagnoses (ICD-10-CM)

| Code | Display | Use |
|---|---|---|
| R10.A1 | Flank pain, right side | Pain in the right side when upright |
| N13.30 | Unspecified hydronephrosis | Swelling of the right kidney that comes and goes |
| N28.83 | Nephroptosis | Movable ('floating') right kidney |
| Z79.1 | Long term (current) use of non-steroidal anti-inflammatories (NSAID) | Ibuprofen on most days |
| N13.0 | Hydronephrosis with ureteropelvic junction obstruction | Right kidney that blocks its own outlet when it drops |
| R50.9 | Fever, unspecified | Fever and shaking chills with pain over the blocked right kidney |
| N13.6 | Pyonephrosis | Infected right kidney behind a blocked outlet |
| A41.51 | Sepsis due to Escherichia coli [E. coli] | Sepsis from the kidney |
| N17.9 | Acute kidney failure, unspecified | Drop in kidney function during the sepsis |
| Z93.6 | Other artificial openings of urinary tract status | Drainage tube in the right kidney |

## Medications (RxNorm)

| Code | Display | Use |
|---|---|---|
| 310965 | ibuprofen 200 MG Oral Tablet | Ibuprofen 200 mg oral tablet |
| 198440 | acetaminophen 500 MG Oral Tablet | Acetaminophen 500 mg oral tablet |

## Immunizations (CVX)

| Code | Display | Use |
|---|---|---|
| 115 | Tdap | Tdap vaccine |
| 187 | zoster recombinant | Shingles vaccine |
| 216 | Pneumococcal conjugate PCV20, polysaccharide CRM197 conjugate, adjuvant, PF | Pneumococcal vaccine |
| 140 | Influenza, split virus, trivalent, PF | Influenza vaccine |

## Procedures (SNOMED CT)

| Code | Display | Use |
|---|---|---|
| 117010004 | Urine culture | Urine culture; Culture of urine from the right kidney; Culture of urine from the tube before the operation |
| 1345060009 | Ultrasonography of kidney, ureter and urinary bladder | Ultrasound of the kidneys; Ultrasound of the kidneys lying down and standing |
| 713859006 | Computed tomography of urinary tract excretory phase with contrast | CT of the urinary tract with contrast |
| 439396000 | Radionuclide imaging of kidney after administration of diuretic | Kidney function scan with a diuretic; Kidney function scan |
| 1367624009 | Imaging guided percutaneous insertion of nephrostomy tube | Drainage tube placed in the right kidney through the back in the evening of the sick visit |
| 30088009 | Blood culture | Blood cultures |
| 418462009 | Fluoroscopic antegrade pyelography | Contrast film through the tube |
| 708918008 | Robot assisted laparoscopic pyeloplasty | Keyhole operation with robot assistance |
| 446126004 | Laparoscopic nephropexy | In the same operation the right kidney was fixed to the muscle behind it |
| 33533004 | Removal of nephrostomy tube | Drainage tube taken out of the right kidney |
| 176074005 | Cystoscopic removal of ureteric stent | Stent removed through the bladder |
| 713603004 | Advance care planning | Advance care planning conversation |
| 24623002 | Screening mammography | Screening mammogram |

Visit types and other SNOMED CT concepts: 390906007 Follow-up encounter; 185345009 Encounter for symptom; 86013001 Periodic reevaluation and management of healthy individual; 716186003 No known allergy.

## Observations (LOINC)

| Code | Display | Use |
|---|---|---|
| 2160-0 | Creatinine [Mass/volume] in Serum or Plasma | Creatinine, mg/dL |
| 98979-8 | Glomerular filtration rate [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)/1.73 sq M | eGFR (CKD-EPI 2021), mL/min/{1.73_m2} |
| 2823-3 | Potassium [Moles/volume] in Serum or Plasma | Potassium, mmol/L |
| 2951-2 | Sodium [Moles/volume] in Serum or Plasma | Sodium, mmol/L |
| 718-7 | Hemoglobin [Mass/volume] in Blood | Hemoglobin, g/dL |
| 6690-2 | Leukocytes [#/volume] in Blood by Automated count | White cell count, 10*3/uL |
| 9318-7 | Albumin/Creatinine [Mass Ratio] in Urine | Urine albumin-to-creatinine ratio, mg/g |
| 44261-6 | Patient Health Questionnaire 9 item (PHQ-9) total score [Reported] | PHQ-9, {score} |
| 72514-3 | Pain severity - 0-10 verbal numeric rating [Score] - Reported | Pain in the side, 0 to 10, {score} |
| 1988-5 | C reactive protein [Mass/volume] in Serum or Plasma | C-reactive protein, mg/L |
| 2093-3 | Cholesterol [Mass/volume] in Serum or Plasma | Total cholesterol, mg/dL |
| 2085-9 | Cholesterol in HDL [Mass/volume] in Serum or Plasma | HDL cholesterol, mg/dL |
| 13457-7 | Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation | LDL cholesterol, mg/dL |
| 2571-8 | Triglyceride [Mass/volume] in Serum or Plasma | Triglycerides, mg/dL |
| 55758-7 | Patient Health Questionnaire 2 item (PHQ-2) total score [Reported] | PHQ-2, {score} |
| 70274-6 | Generalized anxiety disorder 7 item (GAD-7) total score [Reported.PHQ] | GAD-7, {score} |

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

Panels (LOINC): 58410-2 CBC panel - Blood by Automated count; 24323-8 Comprehensive metabolic 2000 panel - Serum or Plasma; 24331-1 Lipid 1996 panel - Serum or Plasma.

SNOMED CT has no single concept for a robot-assisted repair of the kidney outlet together with a fixation, so the operation is recorded as two procedures. The fixation uses 'Laparoscopic nephropexy'. CPT 99396 appears only as plain text.
